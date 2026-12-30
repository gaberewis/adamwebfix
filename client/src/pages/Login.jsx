import { Form, Link, useActionData } from "react-router-dom";
import { SubmitButton, FormRow, Navbar } from "../components";



const Login = () => {
    const actionData = useActionData();
    return (
        <>
        
                     <div  style={{ margin: "2rem 0rem 6rem .85rem "}}  > <Navbar/></div>
           
            <div className="form-container">
               
                <Form method='post' className="form">
                     <h4 className="form-title">Login</h4>
                    <FormRow type="email" name="email" required />
                    <FormRow type='password' name='password' required />
                    {actionData?.errMsg && <p className="error" >{actionData.errMsg}</p>}
                    <Link to={"/forget-password"}>forget password?</Link>
                    <SubmitButton />
                    <p className="margin-t">
                        Not a member yet?{" "}
                        <Link to="/register" >
                            Register
                        </Link>
                    </p>

                </Form></div></>

    )
}

export default Login;