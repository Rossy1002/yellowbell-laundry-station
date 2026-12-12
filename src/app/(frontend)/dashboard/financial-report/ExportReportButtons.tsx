'use client'

export interface ProfitLossExportData {
  periodLabel: string
  statusLabel: string
  walkInRevenue: number
  deliveryOrdersRevenue: number
  unpaidReceivables: number
  grossCollectedRevenue: number
  expenseLines: Array<{ label: string; amount: number }>
  netIncome: number
}

export default function ExportReportButtons({ data }: { data: ProfitLossExportData }) {
  function handleExportCsv() {
    const slug = data.periodLabel.toLowerCase().replace(/\s+/g, '-')
    const rows: string[][] = [
      ['YELLOWBELL LAUNDRY STATION'],
      ['Profit & Loss Statement', data.periodLabel],
      ['Status', data.statusLabel],
      [],
      ['Account / Line Item', 'Amount (PHP)'],
      ['Walk-in laundry revenue', String(data.walkInRevenue)],
      ['Pickup & delivery laundry revenue', String(data.deliveryOrdersRevenue)],
      ['Unpaid receivables', String(data.unpaidReceivables)],
      ['Gross collected revenue', String(data.grossCollectedRevenue)],
      ...data.expenseLines.map((item) => [item.label, String(-item.amount)]),
      ['Net income', String(data.netIncome)],
    ]

    const csvContent =
      '\uFEFF' +
      rows
        .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `yellowbell-profit-and-loss-${slug}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  function handleExportPdf() {
    const printWindow = window.open('', '_blank', 'width=820,height=920')
    if (!printWindow) {
      window.print()
      return
    }

    const expenseRowsHtml = data.expenseLines
      .map(
        (item) => `
          <tr>
            <td style="padding: 11px 0; border-bottom: 1px solid #f0eae4; color: #594542;">${item.label}</td>
            <td style="padding: 11px 0; border-bottom: 1px solid #f0eae4; text-align: right; font-weight: 700; color: #2b211f;">(₱${item.amount.toLocaleString()})</td>
          </tr>
        `,
      )
      .join('')

    const netIncomeFormatted = `${data.netIncome < 0 ? '-' : ''}₱${Math.abs(data.netIncome).toLocaleString()}`

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Profit & Loss Statement — ${data.periodLabel}</title>
          <style>
            @page { size: A4; margin: 18mm; }
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              color: #2b211f;
              margin: 0;
              padding: 24px;
              background: #ffffff;
            }
            .card {
              max-width: 680px;
              margin: 0 auto;
              border: 1px solid #e5dcd2;
              border-radius: 16px;
              padding: 32px;
            }
            .brand {
              font-size: 11px;
              font-weight: 800;
              letter-spacing: 0.14em;
              text-transform: uppercase;
              color: #8a776d;
            }
            .header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              margin-top: 6px;
              padding-bottom: 20px;
              border-bottom: 2px solid #f0eae4;
            }
            h1 {
              margin: 4px 0 0;
              font-size: 24px;
              font-weight: 800;
            }
            .badge {
              background: ${data.netIncome >= 0 ? '#feefb8' : '#fee2e2'};
              color: ${data.netIncome >= 0 ? '#432f2e' : '#991b1b'};
              font-size: 12px;
              font-weight: 700;
              padding: 6px 12px;
              border-radius: 10px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 16px;
              font-size: 14px;
            }
            .gross-row td {
              padding: 16px 0;
              font-size: 15px;
              font-weight: 800;
              border-bottom: 2px solid #e5dcd2;
            }
            .net-box {
              margin-top: 20px;
              background: #432f2e;
              color: #ffffff;
              padding: 16px 20px;
              border-radius: 12px;
              display: flex;
              justify-content: space-between;
              font-size: 16px;
              font-weight: 800;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            .footer {
              margin-top: 20px;
              font-size: 11px;
              color: #998b84;
              text-align: right;
            }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="brand">Yellowbell Laundry Station • Profit &amp; Loss Statement</div>
            <div class="header">
              <div>
                <h1>${data.periodLabel}</h1>
              </div>
              <span class="badge">${data.statusLabel}</span>
            </div>

            <table>
              <tbody>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #f0eae4; color: #594542;">Walk-in laundry revenue</td>
                  <td style="padding: 11px 0; border-bottom: 1px solid #f0eae4; text-align: right; font-weight: 700;">₱${data.walkInRevenue.toLocaleString()}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #f0eae4; color: #594542;">Pickup &amp; delivery laundry revenue</td>
                  <td style="padding: 11px 0; border-bottom: 1px solid #f0eae4; text-align: right; font-weight: 700;">₱${data.deliveryOrdersRevenue.toLocaleString()}</td>
                </tr>
                <tr>
                  <td style="padding: 11px 0; border-bottom: 1px solid #f0eae4; color: #594542;">Unpaid receivables</td>
                  <td style="padding: 11px 0; border-bottom: 1px solid #f0eae4; text-align: right; font-weight: 600; color: #80736d;">₱${data.unpaidReceivables.toLocaleString()}</td>
                </tr>
                <tr class="gross-row">
                  <td>Gross collected revenue</td>
                  <td style="text-align: right;">₱${data.grossCollectedRevenue.toLocaleString()}</td>
                </tr>
                ${expenseRowsHtml}
              </tbody>
            </table>

            <div class="net-box">
              <span>Net income</span>
              <span>${netIncomeFormatted}</span>
            </div>

            <div class="footer">Generated on ${new Date().toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
          </div>
          <script>
            window.onload = function () {
              window.focus();
              window.print();
            };
          </script>
        </body>
      </html>
    `)
    printWindow.document.close()
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleExportCsv}
        className="rounded-xl border border-[#d9cec1] bg-white px-4 py-2.5 text-xs font-bold text-[#432f2e] shadow-2xs transition hover:bg-[#f5f0ea]"
      >
        Export CSV
      </button>
      <button
        type="button"
        onClick={handleExportPdf}
        className="rounded-xl bg-[#432f2e] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#2b211f]"
      >
        Export PDF
      </button>
    </div>
  )
}