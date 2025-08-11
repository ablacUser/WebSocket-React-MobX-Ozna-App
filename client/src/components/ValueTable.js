import React from 'react';
import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import { observer } from 'mobx-react-lite';
import store from '../store/ParameterStore';

export const ValueTable = observer(() => {
  const data = React.useMemo(
    () => [...store.activeValues].reverse(),
    [store.activeValues]
  );

  const columns = React.useMemo(
    () => [
      {
        header: 'Дата',
        accessorKey: 'timestamp',
        cell: (info) => new Date(info.getValue()).toLocaleTimeString()
      },
      {
        header: 'Значение',
        accessorKey: 'value',
        cell: (info) => info.getValue().toFixed(2)
      }
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div style={{ marginBottom: '20px' }}>
      <h3>История (последние 10 минут)</h3>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          border: '1px solid #585050ff',
          color:  '#ffffffff'
        }}
      >
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  style={{
                    border: '1px solid #ccc',
                    padding: '8px',
                    backgroundColor: '#f0f0f0',
                    color: '#000'
                  }}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.length === 0 ? (
            <tr>
              <td
                colSpan="2"
                style={{ textAlign: 'center', padding: '10px' }}
              >
                Нет данных
              </td>
            </tr>
          ) : (
            table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    style={{
                      border: '1px solid #ccc',
                      padding: '6px',
                    }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
});