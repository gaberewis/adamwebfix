import { FormRow } from "../components";
import { Form, Link, useActionData } from "react-router-dom";
import { SubmitButton } from '../components';
import { DashboardContext } from './Dashboard';




const EditUser = ()=>{

    const {user } = DashboardContext();
const actionData = useActionData();

    return(
         <Form className="form" method="post" >
            <p className="title-underline">Edite</p>
            <FormRow type="text" name="name" defaultValue={user.userName} />
             <FormRow type="email" name="email" defaultValue={user.userEmail} />
              <FormRow type="password"  name="password"  />
              {actionData?.errMsg && (<p className="error">{actionData.errMsg}</p>)}
              < SubmitButton />
         </Form>
    )
}
export default EditUser;