import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getReport } from '../api/client'

export default function ReportPage() {
  const { franchiseId } = useParams()
  const [report, setReport] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getReport(franchiseId)
      .then(setReport)
      .catch((err) => setError(err.message))
  }, [franchiseId])

  const branches = report?.branches ?? []
  // La sucursal con más unidades ocupa el 100% de la barra. El 1 evita dividir entre 0
  const maxUnits = Math.max(1, ...branches.map((branch) => branch.totalUnits))

  return (
    <main>
      <Link className="back" to={`/franchises/${franchiseId}/branches`}>← Back to branches</Link>
      <h1>{report ? `${report.franchiseName}: stock report` : 'Stock report'}</h1>

      {error && <p className="error" role="alert">{error}</p>}
      {!report && !error && <p className="hint">Loading...</p>}
      {report && branches.length === 0 && <p className="hint">No branches to report yet.</p>}

      {branches.length > 0 && (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Branch</th>
                <th className="number">Products</th>
                <th className="number">To restock</th>
                <th>Total units</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((branch) => (
                <tr key={branch.branchId}>
                  <td>
                    <Link to={`/franchises/${franchiseId}/branches/${branch.branchId}/products`}>
                      {branch.branchName}
                    </Link>
                  </td>
                  <td className="number">{branch.productCount}</td>
                  <td className="number">{branch.toRestock}</td>
                  <td>
                    <div className="units">
                      <span>{branch.totalUnits}</span>
                      <div className="bar">
                        <div style={{ width: `${(branch.totalUnits / maxUnits) * 100}%` }} />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}
