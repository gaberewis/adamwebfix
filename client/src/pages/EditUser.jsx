import { FormRow } from "../components";
import { Form, Link, useActionData } from "react-router-dom";
import { SubmitButton } from '../components';
import { DashboardContext } from './Dashboard';
import { RiDashboardFill } from 'react-icons/ri';
import styled from "styled-components";




const EditUser = ()=>{

    const {user } = DashboardContext();
const actionData = useActionData();

    return(
        <>
        <Stl>
         <Link to="/dashboard" className="back-link">
                       <RiDashboardFill color='#2563EB'/> Back to dashboard
                   </Link>
                   </Stl>
         <Form className="form" method="post" >
            <p className="form-title">Edite</p>
            <FormRow type="text" name="name" defaultValue={user.userName} />
             <FormRow type="email" name="email" defaultValue={user.userEmail} />
              <FormRow type="password"  name="password"  />
              {actionData?.errMsg && (<p className="error">{actionData.errMsg}</p>)}
              < SubmitButton />
         </Form>
        </>
    )
}
export default EditUser;


const Stl =   styled.section `

 padding : 1.5rem 2.5rem;
.back-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.95rem;
    text-decoration: none;
    color: inherit;
    margin-bottom : 6rem;
    opacity: 0.85;
    transition: opacity 0.15s;
  }
  .back-link:hover,
  .back-link:focus-visible {
    opacity: 1;
  }`