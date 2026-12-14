import { team } from "../../../../data/team";

const employeePage = async ({ params }: {params : Promise<{slug : string}>}) => {

    const { slug } = await params;

    const employee = team.find((emp) => emp.slug == slug);

    if(!employee){
        return(
            <h1>Employee not found</h1>
        )
    }

    return(
        <>
            <h1>{employee.name}</h1>
        </>
    )

}

export default employeePage;