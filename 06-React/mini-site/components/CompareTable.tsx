type CompareTableProps = {
  colunas: string[];
  linhas: string[][];
};

export default function CompareTable({ colunas, linhas }: CompareTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-slate-50 text-slate-900">
          <tr>
            {colunas.map((coluna) => (
              <th key={coluna} scope="col" className="px-4 py-3 font-semibold">
                {coluna}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
          {linhas.map((linha) => (
            <tr key={linha[0]}>
              {linha.map((celula, i) => (
                <td key={i} className={`px-4 py-3 align-top ${i === 0 ? "font-medium text-slate-900" : ""}`}>
                  {celula}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
