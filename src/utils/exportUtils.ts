import type {
  DataRow,
  DataColumn,
} from '../types/explorer'

function downloadFile(
  content: string,
  filename: string,
  mimeType: string
) {
  const blob = new Blob(
    [content],
    { type: mimeType }
  )

  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')

  link.href = url
  link.download = filename

  document.body.appendChild(link)

  link.click()
  link.remove()

  setTimeout(() => {
    URL.revokeObjectURL(url)
  }, 1000)
}

function escapeCSV(value: unknown): string {
  let text = String(value ?? '')

  // Protect against spreadsheet formula injection
  if (/^\s*[=+\-@\t\r\n]/.test(text)) {
    text = "'" + text
  }

  return `"${text.replace(/"/g, '""')}"`
}

export function exportCSV(
  rows: DataRow[],
  columns: DataColumn[],
  filename: string
) {
  const headers = columns
    .map((column) => escapeCSV(column.label))
    .join(',')

  const records = rows.map((row) =>
    columns
      .map((column) =>
        escapeCSV(row[column.key])
      )
      .join(',')
  )

  const csv = [
    headers,
    ...records,
  ].join('\r\n')

  downloadFile(
    '\uFEFF' + csv,
    `${filename}.csv`,
    'text/csv;charset=utf-8;'
  )
}

export function exportJSON(
  rows: DataRow[],
  filename: string
) {
  const data = {
    source: 'Department of Agriculture, Sri Lanka',
    exportedAt: new Date().toISOString(),
    totalRecords: rows.length,
    records: rows,
  }

  downloadFile(
    JSON.stringify(data, null, 2),
    `${filename}.json`,
    'application/json'
  )
}