import { Form, Link } from "react-router-dom";
import { FormRow, SubmitButton, Terms, Navbar } from '../components';
import { useActionData } from 'react-router-dom';
import { useState } from "react";
import Stl from "../css-pocket/register";



const Register = () => {
    const actionData = useActionData();
    const [isChecked, setIschecked] = useState(true);
    const [terms, setTerms] = useState(false);
    return (
        <Stl>
            <div  style={{ marginBottom: "6rem" }}  > <Navbar/></div>
         
            <div className="form-container">
                <Form method="post" className="form">
                    <h4 className="form-title">Register</h4>
                    <FormRow type='text' name='name' required />
                    <FormRow type='email' name='email' required />
                    <FormRow type='password' name='password' required />
                    {actionData?.errMsg && <p className="error" >{actionData.errMsg}</p>}
                    <div className="check-t">
                        <input type="checkbox"
                            onChange={() => setIschecked(!isChecked)}
                        /> <span> Accept <Link to="#" onClick={() => setTerms(true)} >Terms and conditions</Link> </span> </div>
                    <SubmitButton disabled={isChecked} />
                    <p className="margin-t">Already a member?{" "}<Link to='/login' className="member-btn" > Login</Link>

                    </p>
                </Form>
            </div>
            <Terms terms={terms} setTerms={setTerms} />

        </Stl>


    )
}

export default Register;