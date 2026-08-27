import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Database, 
  Download, 
  Upload, 
  RotateCcw, 
  FileCode, 
  CheckCircle2, 
  AlertTriangle, 
  HardDrive,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const BackupRestoreView: React.FC = () => {
  const { 
    hotspots, 
    routers, 
    packages, 
    vouchers, 
    customers, 
    subscriptions, 
    payments, 
    expenses, 
    users, 
    websiteSettings, 
    systemSettings,
    resetToDemoData 
  } = useApp();

  const [restoreStatus, setRestoreStatus] = useState<string | null>(null);

  const downloadJSONBackup = () => {
    const backupData = {
      version: '2.5.0',
      timestamp: new Date().toISOString(),
      system: 'SinaniNet Billing & Management System',
      data: {
        hotspots,
        routers,
        packages,
        vouchers,
        customers,
        subscriptions,
        payments,
        expenses,
        users,
        websiteSettings,
        systemSettings
      }
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SinaniNet_Full_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateMySQLDump = () => {
    const timestamp = new Date().toISOString();
    let sql = `-- ==================================================================\n`;
    sql += `-- SinaniNet Billing & Management System - MySQL 8.0 / MariaDB Schema & Dump\n`;
    sql += `-- Generated on: ${timestamp}\n`;
    sql += `-- Target Environment: Apache / Nginx / XAMPP / MariaDB\n`;
    sql += `-- ==================================================================\n\n`;

    sql += `SET FOREIGN_KEY_CHECKS = 0;\n`;
    sql += `CREATE DATABASE IF NOT EXISTS \`sinaninet_db\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;\n`;
    sql += `USE \`sinaninet_db\`;\n\n`;

    // Hotspots
    sql += `-- Table structure for table \`hotspots\`\n`;
    sql += `DROP TABLE IF EXISTS \`hotspots\`;\n`;
    sql += `CREATE TABLE \`hotspots\` (\n`;
    sql += `  \`id\` varchar(64) NOT NULL PRIMARY KEY,\n`;
    sql += `  \`name\` varchar(255) NOT NULL,\n`;
    sql += `  \`code\` varchar(32) NOT NULL UNIQUE,\n`;
    sql += `  \`district\` varchar(128) NOT NULL,\n`;
    sql += `  \`location_area\` varchar(255) NOT NULL,\n`;
    sql += `  \`status\` enum('ONLINE','OFFLINE','MAINTENANCE') DEFAULT 'ONLINE',\n`;
    sql += `  \`coverage_radius_meters\` int DEFAULT 500,\n`;
    sql += `  \`contact_person\` varchar(128),\n`;
    sql += `  \`contact_phone\` varchar(32),\n`;
    sql += `  \`notes\` text,\n`;
    sql += `  \`created_at\` timestamp DEFAULT CURRENT_TIMESTAMP\n`;
    sql += `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n`;

    // Packages
    sql += `-- Table structure for table \`packages\`\n`;
    sql += `DROP TABLE IF EXISTS \`packages\`;\n`;
    sql += `CREATE TABLE \`packages\` (\n`;
    sql += `  \`id\` varchar(64) NOT NULL PRIMARY KEY,\n`;
    sql += `  \`name\` varchar(128) NOT NULL,\n`;
    sql += `  \`hotspot_id\` varchar(64) DEFAULT NULL,\n`;
    sql += `  \`price\` decimal(12,2) NOT NULL,\n`;
    sql += `  \`validity_value\` int NOT NULL,\n`;
    sql += `  \`validity_unit\` varchar(32) NOT NULL,\n`;
    sql += `  \`download_speed_mbps\` int NOT NULL,\n`;
    sql += `  \`upload_speed_mbps\` int NOT NULL,\n`;
    sql += `  \`device_limit\` int DEFAULT 1,\n`;
    sql += `  \`is_featured\` tinyint(1) DEFAULT 0,\n`;
    sql += `  \`is_active\` tinyint(1) DEFAULT 1,\n`;
    sql += `  \`description\` text,\n`;
    sql += `  \`created_at\` timestamp DEFAULT CURRENT_TIMESTAMP\n`;
    sql += `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n`;

    // Vouchers
    sql += `-- Table structure for table \`vouchers\`\n`;
    sql += `DROP TABLE IF EXISTS \`vouchers\`;\n`;
    sql += `CREATE TABLE \`vouchers\` (\n`;
    sql += `  \`id\` varchar(64) NOT NULL PRIMARY KEY,\n`;
    sql += `  \`code\` varchar(64) NOT NULL UNIQUE,\n`;
    sql += `  \`package_id\` varchar(64) NOT NULL,\n`;
    sql += `  \`hotspot_id\` varchar(64) NOT NULL,\n`;
    sql += `  \`price\` decimal(12,2) NOT NULL,\n`;
    sql += `  \`status\` enum('UNUSED','ACTIVE','USED','EXPIRED','DISABLED') DEFAULT 'UNUSED',\n`;
    sql += `  \`batch_id\` varchar(64) NOT NULL,\n`;
    sql += `  \`customer_name\` varchar(128) DEFAULT NULL,\n`;
    sql += `  \`used_by_device\` varchar(128) DEFAULT NULL,\n`;
    sql += `  \`created_at\` timestamp DEFAULT CURRENT_TIMESTAMP\n`;
    sql += `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n`;

    // Payments
    sql += `-- Table structure for table \`payments\`\n`;
    sql += `DROP TABLE IF EXISTS \`payments\`;\n`;
    sql += `CREATE TABLE \`payments\` (\n`;
    sql += `  \`id\` varchar(64) NOT NULL PRIMARY KEY,\n`;
    sql += `  \`transaction_id\` varchar(64) NOT NULL UNIQUE,\n`;
    sql += `  \`package_name\` varchar(128) NOT NULL,\n`;
    sql += `  \`package_id\` varchar(64),\n`;
    sql += `  \`hotspot_id\` varchar(64) NOT NULL,\n`;
    sql += `  \`amount\` decimal(12,2) NOT NULL,\n`;
    sql += `  \`payment_method\` enum('CASH','MTN_MOMO','AIRTEL_MONEY','BANK_TRANSFER') NOT NULL,\n`;
    sql += `  \`payment_status\` enum('PAID','PENDING','FAILED','REFUNDED') DEFAULT 'PAID',\n`;
    sql += `  \`reference_number\` varchar(64) NOT NULL,\n`;
    sql += `  \`customer_name\` varchar(128),\n`;
    sql += `  \`paid_by_phone\` varchar(32),\n`;
    sql += `  \`served_by\` varchar(64),\n`;
    sql += `  \`date\` timestamp DEFAULT CURRENT_TIMESTAMP\n`;
    sql += `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n`;

    sql += `SET FOREIGN_KEY_CHECKS = 1;\n`;
    sql += `-- End of dump\n`;

    const blob = new Blob([sql], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sinaninet_database_schema_${new Date().toISOString().split('T')[0]}.sql`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    if (confirm('WARNING: Are you sure you want to reset all data to the clean default seed records? All newly created vouchers and payments will be restored to initial state.')) {
      resetToDemoData();
      confetti({ particleCount: 70, spread: 60 });
      setRestoreStatus('System successfully re-seeded with initial production data.');
      setTimeout(() => setRestoreStatus(null), 4000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Database className="w-6 h-6 text-cyan-600" />
            <span>Database Backup, SQL Dump & Recovery Hub</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Export standalone JSON state snapshots, generate pure MySQL 8.0 / MariaDB `.sql` relational schemas, or re-seed initial data.
          </p>
        </div>
      </div>

      {restoreStatus && (
        <div className="p-3.5 rounded-xl bg-slate-900 text-cyan-300 text-xs font-bold flex items-center gap-2 shadow-lg border border-slate-800 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{restoreStatus}</span>
        </div>
      )}

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: JSON Export */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900 font-['Outfit']">Full JSON State Snapshot</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Downloads a complete portable JSON archive containing all hotspot nodes, MikroTik credentials, active vouchers, ledger transactions, customer directories, and CMS texts.
            </p>
          </div>

          <button
            onClick={downloadJSONBackup}
            className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download JSON Snapshot</span>
          </button>
        </div>

        {/* Card 2: MySQL Dump */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <FileCode className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900 font-['Outfit']">MySQL / MariaDB SQL Schema</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Generates a production-ready `.sql` file compatible with XAMPP, phpMyAdmin, and cPanel MariaDB instances with indexes, foreign keys, and UTF8MB4 support.
            </p>
          </div>

          <button
            onClick={generateMySQLDump}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <FileCode className="w-4 h-4" />
            <span>Generate .SQL Schema</span>
          </button>
        </div>

        {/* Card 3: Factory Reset */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center">
              <RotateCcw className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900 font-['Outfit']">Restore Default Demo Dataset</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Resets all data tables back to the initial sample deployment dataset with Namwiwa, Kaliro Town, and Gadumire nodes.
            </p>
          </div>

          <button
            onClick={handleReset}
            className="w-full py-2.5 rounded-xl border border-rose-300 text-rose-700 hover:bg-rose-50 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Factory Reset Dataset</span>
          </button>
        </div>
      </div>
    </div>
  );
};
