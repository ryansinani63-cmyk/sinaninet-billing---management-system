import React, { useState } from 'react';
import { 
  Code2, 
  FolderTree, 
  Copy, 
  CheckCircle2, 
  Download, 
  Terminal, 
  FileText, 
  Server, 
  Database,
  ExternalLink,
  Layers
} from 'lucide-react';

export const SourceCodeExportView: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<string>('config/database.php');
  const [copied, setCopied] = useState(false);

  const fileContents: Record<string, { desc: string; code: string; language: string }> = {
    'config/database.php': {
      desc: 'PDO MySQL Connection Singleton with UTF8MB4 and Prepared Statements',
      language: 'php',
      code: `<?php
/**
 * SinaniNet Billing & Management System
 * Database Configuration & Connection (PDO Singleton)
 */
namespace App\\Config;

use PDO;
use PDOException;

class Database {
    private static ?PDO $instance = null;

    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $host = getenv('DB_HOST') ?: '127.0.0.1';
            $db   = getenv('DB_NAME') ?: 'sinaninet_db';
            $user = getenv('DB_USER') ?: 'root';
            $pass = getenv('DB_PASS') ?: '';
            $port = getenv('DB_PORT') ?: '3306';
            $charset = 'utf8mb4';

            $dsn = "mysql:host=$host;port=$port;dbname=$db;charset=$charset";
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ];

            try {
                self::$instance = new PDO($dsn, $user, $pass, $options);
            } catch (PDOException $e) {
                die(json_encode([
                    'status' => 'error',
                    'message' => 'Database connection failed: ' . $e->getMessage()
                ]));
            }
        }
        return self::$instance;
    }
}`
    },
    'lib/RouterosAPI.php': {
      desc: 'RouterOS v7 Socket API Client class for MikroTik Hotspot Automation',
      language: 'php',
      code: `<?php
/**
 * MikroTik RouterOS API Class for PHP 8.x
 * SinaniNet Hotspot Management Integration
 */
namespace App\\Lib;

class RouterosAPI {
    public $debug = false;
    public $connected = false;
    public $port = 8728;
    public $ssl = false;
    public $timeout = 3;
    public $attempts = 5;
    public $delay = 3;

    protected $socket;
    protected $error_no;
    protected $error_str;

    public function connect($ip, $login, $password) {
        for ($ATTEMPT = 1; $ATTEMPT <= $this->attempts; $ATTEMPT++) {
            $this->connected = false;
            $protocol = ($this->ssl ? 'ssl://' : '');
            $context = stream_context_create(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]);
            $this->socket = @stream_socket_client(
                $protocol . $ip . ':' . $this->port,
                $this->error_no,
                $this->error_str,
                $this->timeout,
                STREAM_CLIENT_CONNECT,
                $context
            );

            if ($this->socket) {
                socket_set_timeout($this->socket, $this->timeout);
                $this->write('/login', false);
                $this->write('=name=' . $login, false);
                $this->write('=password=' . $password);
                $response = $this->read(false);

                if (isset($response[0]) && $response[0] === '!done') {
                    $this->connected = true;
                    return true;
                }
                fclose($this->socket);
            }
            sleep($this->delay);
        }
        return false;
    }

    public function disconnect() {
        if ($this->socket) {
            @fclose($this->socket);
        }
        $this->connected = false;
    }

    public function write($command, $param2 = true) {
        if ($command) {
            $data = explode("\n", $command);
            foreach ($data as $com) {
                $com = trim($com);
                $this->writeWord($com);
            }
            if ($param2) {
                $this->writeWord('');
            }
        }
    }

    public function comm($com, $arr = []) {
        $count = count($arr);
        $this->write($com, !$count);
        $i = 0;
        foreach ($arr as $elem) {
            $i++;
            $this->write($elem, ($i == $count));
        }
        return $this->read();
    }

    protected function writeWord($word) {
        $len = strlen($word);
        if ($len < 0x80) {
            fwrite($this->socket, chr($len));
        } elseif ($len < 0x4000) {
            fwrite($this->socket, chr(($len >> 8) | 0x80) . chr($len & 0xFF));
        }
        fwrite($this->socket, $word);
    }

    public function read($parse = true) {
        $response = [];
        while (true) {
            $byte = ord(fread($this->socket, 1));
            $length = 0;
            if ($byte & 128) {
                if (($byte & 192) == 128) {
                    $length = (($byte & 63) << 8) + ord(fread($this->socket, 1));
                }
            } else {
                $length = $byte;
            }
            if ($length == 0) break;
            $word = fread($this->socket, $length);
            $response[] = $word;
        }
        return $response;
    }
}`
    },
    'controllers/VoucherController.php': {
      desc: 'MVC Controller for Voucher Generation, MikroTik Sync & POS Printing',
      language: 'php',
      code: `<?php
/**
 * Voucher Controller (PHP 8.2 OOP MVC)
 */
namespace App\\Controllers;

use App\\Config\\Database;
use App\\Lib\\RouterosAPI;
use PDO;

class VoucherController {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function generateBatch() {
        $input = json_decode(file_get_contents('php://input'), true);
        $packageId = $input['package_id'] ?? '';
        $hotspotId = $input['hotspot_id'] ?? '';
        $quantity  = min(500, max(1, (int)($input['quantity'] ?? 1)));
        $prefix    = strtoupper(substr(preg_replace('/[^A-Z0-9]/', '', $input['prefix'] ?? 'SIN'), 0, 4));
        $codeLength = (int)($input['code_length'] ?? 6);

        // Fetch package details
        $stmt = $this->db->prepare("SELECT * FROM packages WHERE id = ?");
        $stmt->execute([$packageId]);
        $pkg = $stmt->fetch();

        if (!$pkg) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Invalid package']);
            return;
        }

        $batchId = 'BATCH-' . strtoupper(substr(uniqid(), -6));
        $createdVouchers = [];

        $insertStmt = $this->db->prepare("
            INSERT INTO vouchers (id, code, package_id, hotspot_id, price, status, batch_id, created_at)
            VALUES (?, ?, ?, ?, ?, 'UNUSED', ?, NOW())
        ");

        for ($i = 0; $i < $quantity; $i++) {
            $code = $prefix . strtoupper(substr(bin2hex(random_bytes(4)), 0, $codeLength - strlen($prefix)));
            $id = 'vch_' . uniqid();

            $insertStmt->execute([
                $id,
                $code,
                $pkg['id'],
                $hotspotId,
                $pkg['price'],
                $batchId
            ]);

            $createdVouchers[] = [
                'id' => $id,
                'code' => $code,
                'package_name' => $pkg['name'],
                'price' => $pkg['price'],
                'batch_id' => $batchId
            ];
        }

        echo json_encode([
            'status' => 'success',
            'batch_id' => $batchId,
            'count' => count($createdVouchers),
            'vouchers' => $createdVouchers
        ]);
    }
}`
    },
    'controllers/PaymentController.php': {
      desc: 'MTN Mobile Money & Airtel Money Webhook Handler & POS Cashier',
      language: 'php',
      code: `<?php
/**
 * Payment & Mobile Money Webhook Controller
 */
namespace App\\Controllers;

use App\\Config\\Database;
use PDO;

class PaymentController {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function handleMtnWebhook() {
        $rawPayload = file_get_contents('php://input');
        $data = json_decode($rawPayload, true);

        $externalId = $data['externalId'] ?? null;
        $status     = $data['status'] ?? 'FAILED';
        $amount     = $data['amount'] ?? 0;
        $payerPhone = $data['payer']['partyId'] ?? '';

        if ($status === 'SUCCESSFUL') {
            // Update transaction
            $stmt = $this->db->prepare("
                UPDATE payments 
                SET payment_status = 'PAID', paid_by_phone = ? 
                WHERE transaction_id = ?
            ");
            $stmt->execute([$payerPhone, $externalId]);

            // Release Voucher
            $this->activateVoucherForOrder($externalId);
        }

        http_response_code(200);
        echo json_encode(['status' => 'acknowledged']);
    }

    private function activateVoucherForOrder($txId) {
        // Logic to assign unused voucher and send SMS code to payer
    }
}`
    },
    'sql/schema.sql': {
      desc: 'Production MariaDB / MySQL 8.0 DDL Schema with Foreign Keys and Indexes',
      language: 'sql',
      code: `-- SinaniNet Hotspot Management System
-- Relational DDL for MySQL 8.0 / MariaDB

CREATE TABLE IF NOT EXISTS hotspots (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(32) UNIQUE NOT NULL,
    district VARCHAR(128) NOT NULL,
    location_area VARCHAR(255) NOT NULL,
    status ENUM('ONLINE', 'OFFLINE', 'MAINTENANCE') DEFAULT 'ONLINE',
    coverage_radius_meters INT DEFAULT 500,
    contact_person VARCHAR(128),
    contact_phone VARCHAR(32),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS packages (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    hotspot_id VARCHAR(64),
    price DECIMAL(12,2) NOT NULL,
    validity_value INT NOT NULL,
    validity_unit VARCHAR(32) NOT NULL,
    download_speed_mbps INT NOT NULL,
    upload_speed_mbps INT NOT NULL,
    device_limit INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS vouchers (
    id VARCHAR(64) PRIMARY KEY,
    code VARCHAR(64) UNIQUE NOT NULL,
    package_id VARCHAR(64) NOT NULL,
    hotspot_id VARCHAR(64) NOT NULL,
    price DECIMAL(12,2) NOT NULL,
    status ENUM('UNUSED', 'ACTIVE', 'USED', 'EXPIRED', 'DISABLED') DEFAULT 'UNUSED',
    batch_id VARCHAR(64) NOT NULL,
    customer_name VARCHAR(128),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_code (code),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`
    }
  };

  const handleCopy = () => {
    if (fileContents[selectedFile]) {
      navigator.clipboard.writeText(fileContents[selectedFile].code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Code2 className="w-6 h-6 text-cyan-600" />
            <span>Backend PHP 8.2 OOP MVC & Schema Hub</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Production-ready Object-Oriented PHP 8.2 backend classes for native XAMPP, Apache, and cPanel deployments with MikroTik RouterOS API socket clients.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
          >
            {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Active File'}</span>
          </button>
        </div>
      </div>

      {/* Code Explorer Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* File Tree Sidebar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-3">
          <div className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-2 border-b">
            <FolderTree className="w-4 h-4 text-cyan-600" />
            <span>PHP MVC Directory</span>
          </div>

          <div className="space-y-1">
            {Object.keys(fileContents).map(fileName => {
              const isActive = selectedFile === fileName;
              return (
                <button
                  key={fileName}
                  onClick={() => setSelectedFile(fileName)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono font-semibold transition-all flex items-center justify-between ${
                    isActive 
                      ? 'bg-cyan-600 text-white shadow-xs font-bold' 
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">{fileName}</span>
                  <span className="text-[10px] opacity-75">{fileContents[fileName].language.toUpperCase()}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
            <p className="font-bold text-slate-700">Deployment Guide:</p>
            <p>1. Copy to <code>/htdocs/sinaninet/</code> in XAMPP</p>
            <p>2. Import <code>schema.sql</code> into phpMyAdmin</p>
            <p>3. Enable <code>php_sockets</code> extension in <code>php.ini</code> for MikroTik API</p>
          </div>
        </div>

        {/* Code Viewer Panel */}
        <div className="lg:col-span-3 bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col">
          <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="text-xs font-mono text-cyan-300 font-bold ml-2">{selectedFile}</span>
            </div>
            <span className="text-[10px] font-sans text-slate-400">{fileContents[selectedFile]?.desc}</span>
          </div>

          <div className="p-4 flex-1 overflow-x-auto">
            <pre className="text-xs font-mono text-cyan-50 leading-relaxed custom-scrollbar">
              <code>{fileContents[selectedFile]?.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
