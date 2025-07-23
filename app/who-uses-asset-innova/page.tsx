// app/asset-roles/page.tsx
import RoleTable from "@/components/RoleTable";
import { roleTableContent } from "@/data/roleTableData";

const Page = () => {
  return (
    <div className="containerTable">
 <RoleTable
        title={roleTableContent.title}
        description={roleTableContent.description}
        pageIntro={roleTableContent.pageIntro}
        headers={roleTableContent.headers}
        tableData={roleTableContent.tableData}
      />
   
    </div>
     
  );
};

export default Page;
