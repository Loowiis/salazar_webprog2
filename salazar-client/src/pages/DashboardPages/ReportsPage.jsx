import { useEffect, useRef, useState } from 'react';
import { loadUsers } from '../../lib/auth';

const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

export default function ReportsPage() {
  const printRef = useRef(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers()
      .then(setUsers)
      .catch(() => setUsers([]));
  }, []);

  const handlePrint = () => {
    const printContent = printRef.current;

    if (!printContent) {
      return;
    }

    const printWindow = window.open('', '_blank', 'width=1200,height=900');

    if (!printWindow) {
      return;
    }

    const exportedAt = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date());
    const userRows = users.length
      ? users
          .map(
            (user) => `
              <tr>
                <td>${escapeHtml(user.id)}</td>
                <td>${escapeHtml(user.firstName)}</td>
                <td>${escapeHtml(user.lastName)}</td>
                <td>${escapeHtml(user.age || '-')}</td>
                <td>${escapeHtml(`${user.firstName || ''} ${user.lastName || ''}`.trim())}</td>
              </tr>
            `
          )
          .join('')
      : '<tr><td colspan="5">No users found in MongoDB.</td></tr>';

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Reports Summary PDF</title>
          <style>
            @page {
              size: A4;
              margin: 16mm;
            }

            * {
              box-sizing: border-box;
            }

            body {
              margin: 0;
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              background: #ffffff;
              color: #1f2937;
              line-height: 1.6;
            }

            .report-container {
              max-width: 210mm;
              margin: 0 auto;
              padding: 20px;
            }

            .report-header {
              text-align: center;
              margin-bottom: 30px;
              padding-bottom: 20px;
              border-bottom: 3px solid #1f2937;
            }

            .report-header h1 {
              margin: 0 0 10px;
              font-size: 32px;
              font-weight: 700;
              color: #1f2937;
              text-transform: uppercase;
              letter-spacing: 2px;
            }

            .report-header h2 {
              margin: 0 0 8px;
              font-size: 18px;
              font-weight: 500;
              color: #4b5563;
            }

            .report-header p {
              margin: 0;
              font-size: 14px;
              color: #6b7280;
            }

            .report-section {
              margin-bottom: 30px;
              padding: 20px;
              background: #f9fafb;
              border: 1px solid #e5e7eb;
              border-radius: 8px;
              page-break-inside: avoid;
            }

            .report-section h3 {
              margin: 0 0 15px;
              font-size: 20px;
              font-weight: 600;
              color: #1f2937;
              border-bottom: 2px solid #d1d5db;
              padding-bottom: 8px;
            }

            .report-section p {
              margin: 0 0 15px;
              font-size: 14px;
              color: #4b5563;
            }

            .chart-container {
              margin: 20px 0;
              padding: 15px;
              background: white;
              border: 1px solid #e5e7eb;
              border-radius: 6px;
            }

            .data-table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 15px;
              font-size: 12px;
            }

            .data-table th,
            .data-table td {
              padding: 10px;
              text-align: left;
              border: 1px solid #d1d5db;
            }

            .data-table th {
              background: #1f2937;
              color: white;
              font-weight: 600;
              text-transform: uppercase;
              font-size: 11px;
            }

            .data-table tr:nth-child(even) {
              background: #f3f4f6;
            }

            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px solid #d1d5db;
              text-align: center;
              font-size: 12px;
              color: #6b7280;
            }

            @media print {
              body {
                background: white;
              }
              .report-section {
                break-inside: avoid;
              }
            }
          </style>
        </head>
        <body>
          <div class="report-container">
            <header class="report-header">
              <h1>Salazar Dashboard</h1>
              <h2>Reports Summary</h2>
              <p>Analytics overview for generated reports, category breakdown, and completion performance.</p>
              <p>Prepared on: ${exportedAt}</p>
            </header>

            <section class="report-section">
              <h3>Monthly Report Output</h3>
              <p>This chart compares how many reports were generated and how many were completed across the last four months.</p>
              <div class="chart-container">
                <div style="display: flex; align-items: flex-end; justify-content: space-around; height: 200px; padding: 20px;">
                  <div style="text-align: center;">
                    <div style="width: 50px; height: 120px; background: #3b82f6; margin: 0 auto;"></div>
                    <p style="margin: 10px 0 0; font-size: 12px;">Jan</p>
                    <p style="margin: 0; font-size: 10px; color: #6b7280;">18 Gen / 12 Comp</p>
                  </div>
                  <div style="text-align: center;">
                    <div style="width: 50px; height: 160px; background: #3b82f6; margin: 0 auto;"></div>
                    <p style="margin: 10px 0 0; font-size: 12px;">Feb</p>
                    <p style="margin: 0; font-size: 10px; color: #6b7280;">24 Gen / 19 Comp</p>
                  </div>
                  <div style="text-align: center;">
                    <div style="width: 50px; height: 133px; background: #3b82f6; margin: 0 auto;"></div>
                    <p style="margin: 10px 0 0; font-size: 12px;">Mar</p>
                    <p style="margin: 0; font-size: 10px; color: #6b7280;">20 Gen / 17 Comp</p>
                  </div>
                  <div style="text-align: center;">
                    <div style="width: 50px; height: 180px; background: #3b82f6; margin: 0 auto;"></div>
                    <p style="margin: 10px 0 0; font-size: 12px;">Apr</p>
                    <p style="margin: 0; font-size: 10px; color: #6b7280;">27 Gen / 23 Comp</p>
                  </div>
                </div>
              </div>
            </section>

            <section class="report-section">
              <h3>Report Category Distribution</h3>
              <p>This chart shows the distribution of report requests by category for the current reporting period.</p>
              <div class="chart-container">
                <div style="display: flex; align-items: center; justify-content: center; gap: 40px;">
                  <div style="width: 150px; height: 150px; border-radius: 50%; background: conic-gradient(#3b82f6 0deg 126deg, #10b981 126deg 216deg, #f59e0b 216deg 288deg, #ef4444 288deg 360deg);"></div>
                  <div style="font-size: 12px;">
                    <p style="margin: 8px 0;"><span style="color: #3b82f6;">●</span> Sales: 35% (14)</p>
                    <p style="margin: 8px 0;"><span style="color: #10b981;">●</span> Users: 25% (10)</p>
                    <p style="margin: 8px 0;"><span style="color: #f59e0b;">●</span> Inventory: 20% (8)</p>
                    <p style="margin: 8px 0;"><span style="color: #ef4444;">●</span> Finance: 20% (6)</p>
                  </div>
                </div>
              </div>
            </section>

            <section class="report-section">
              <h3>Completion Rate</h3>
              <p>The gauge highlights the current percentage of reports completed on time based on the latest reporting cycle.</p>
              <div class="chart-container">
                <div style="display: flex; align-items: center; justify-content: center; height: 150px;">
                  <div style="width: 120px; height: 120px; border-radius: 50%; background: #10b981; display: flex; align-items: center; justify-content: center; color: white; font-size: 32px; font-weight: bold;">
                    78%
                  </div>
                </div>
              </div>
            </section>

            <section class="report-section">
              <h3>User Data Summary</h3>
              <p>Current user records in the system.</p>
              <table class="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Age</th>
                    <th>Full Name</th>
                  </tr>
                </thead>
                <tbody>
                  ${userRows}
                </tbody>
              </table>
            </section>

            <div class="footer">
              <p>Generated by Salazar Dashboard System | Confidential Document</p>
            </div>
          </div>
          <script>
            window.onload = () => {
              window.print();
              window.onafterprint = () => window.close();
            };
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-light text-gray-900 mb-2">Reports</h1>
        <p className="text-gray-600">Report analytics overview showing generated reports, category breakdown, and current completion performance.</p>
      </div>

      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex gap-3">
          <button className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">Generate</button>
          <button onClick={handlePrint} className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">Export</button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">Filter</button>
        </div>
      </div>

      <div ref={printRef} className="space-y-6">
        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Monthly Report Output</h2>
          <p className="text-gray-600 mb-6">This chart compares how many reports were generated and how many were completed across the last four months.</p>
          <div className="flex items-end justify-around h-48 p-5 bg-white rounded-lg border border-gray-200">
            <div className="text-center">
              <div className="w-12 h-32 bg-gray-900 mx-auto rounded-t"></div>
              <p className="mt-2 text-sm text-gray-700">Jan</p>
              <p className="text-xs text-gray-500">18/12</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-40 bg-gray-900 mx-auto rounded-t"></div>
              <p className="mt-2 text-sm text-gray-700">Feb</p>
              <p className="text-xs text-gray-500">24/19</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-36 bg-gray-900 mx-auto rounded-t"></div>
              <p className="mt-2 text-sm text-gray-700">Mar</p>
              <p className="text-xs text-gray-500">20/17</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-44 bg-gray-900 mx-auto rounded-t"></div>
              <p className="mt-2 text-sm text-gray-700">Apr</p>
              <p className="text-xs text-gray-500">27/23</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Report Category Share</h2>
            <p className="text-gray-600 mb-6">This chart shows the distribution of report requests by category for the current reporting period.</p>
            <div className="flex items-center justify-center gap-10">
              <div className="w-36 h-36 rounded-full" style={{ background: 'conic-gradient(#1f2937 0deg 126deg, #4b5563 126deg 216deg, #6b7280 216deg 288deg, #9ca3af 288deg 360deg)' }}></div>
              <div className="text-sm">
                <p className="mb-2"><span className="text-gray-900">●</span> Sales: 35% (14)</p>
                <p className="mb-2"><span className="text-gray-600">●</span> Users: 25% (10)</p>
                <p className="mb-2"><span className="text-gray-500">●</span> Inventory: 20% (8)</p>
                <p className="mb-2"><span className="text-gray-400">●</span> Finance: 20% (6)</p>
              </div>
            </div>
          </div>

          <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Completion Rate</h2>
            <p className="text-gray-600 mb-6">The gauge highlights the current percentage of reports completed on time based on the latest reporting cycle.</p>
            <div className="flex items-center justify-center h-36">
              <div className="w-28 h-28 rounded-full bg-gray-900 flex items-center justify-center text-white text-3xl font-bold">
                78%
              </div>
            </div>
          </div>
        </div>

        <div className="bg-stone-50 rounded-2xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">User Data Summary</h2>
          <table className="w-full border-collapse mt-4">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="p-3 text-left text-xs uppercase">ID</th>
                <th className="p-3 text-left text-xs uppercase">First Name</th>
                <th className="p-3 text-left text-xs uppercase">Last Name</th>
                <th className="p-3 text-left text-xs uppercase">Age</th>
                <th className="p-3 text-left text-xs uppercase">Full Name</th>
              </tr>
            </thead>
            <tbody>
              {users.length ? (
                users.map((user, index) => (
                  <tr key={user.id} className={`${index % 2 ? 'bg-gray-100' : 'bg-white'} border-b border-gray-200`}>
                    <td className="p-3">{user.id}</td>
                    <td className="p-3">{user.firstName}</td>
                    <td className="p-3">{user.lastName}</td>
                    <td className="p-3">{user.age || '-'}</td>
                    <td className="p-3">{user.firstName} {user.lastName}</td>
                  </tr>
                ))
              ) : (
                <tr className="bg-white">
                  <td className="p-3 text-gray-500" colSpan="5">No users found in MongoDB.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
