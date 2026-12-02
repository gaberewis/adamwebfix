import { Form, useActionData } from "react-router-dom";
import { SubmitButton, FormRow, Navbar } from "../components";
import Stl from "../css-pocket/center";


const ResetPassword = () => {
    const actionData = useActionData();

    return (
        <>
            <Navbar />
            <Stl>
                <Form method='post' className="form" >
                    <FormRow type='password' name='otp' labelText={"OTP"} required />
                    <FormRow type='password' name='password' labelText={'Enter your new password'} required />
                    {actionData?.errMsg && <p className="error" >{actionData.errMsg}</p>}
                    <SubmitButton />
                </Form>
            </Stl>
        </>
    )
}

export default ResetPassword;

