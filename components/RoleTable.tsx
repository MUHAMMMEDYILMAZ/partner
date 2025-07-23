// components/RoleTable.tsx
"use client";

import React from "react";

type TableRow = {
  col1: string;
  col2: string;
  col3: string;
};

type RoleTableProps = {
  title: string;
  description: string;
  pageIntro?: string;
  headers: string[];
  tableData: TableRow[];
};

const RoleTable: React.FC<RoleTableProps> = ({ title, description, pageIntro, headers, tableData }) => {
  return (
    <section className="min-h-screen bg-[#ffe6e6] py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#f25757] mb-6">
          {title}
        </h2>

        {pageIntro && (
          <p className="text-center text-gray-800 text-base md:text-lg max-w-3xl mx-auto mb-6 leading-relaxed">
            {pageIntro}
          </p>
        )}

        <p className="text-center italic font-semibold text-base text-gray-900 mb-10">
          {description}
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                {headers.map((header, index) => (
                  <th
                    key={index}
                    className="text-left p-4 font-semibold text-gray-800 border border-gray-300"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={index} className="border-t border-gray-300">
                  <td className="p-4 align-top border border-gray-200">{row.col1}</td>
                  <td className="p-4 align-top border border-gray-200">{row.col2}</td>
                  <td className="p-4 align-top border border-gray-200">{row.col3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default RoleTable;
