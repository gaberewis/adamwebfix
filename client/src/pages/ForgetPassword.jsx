import { Form, useActionData, Link } from "react-router-dom";
import { FormRow, Navbar } from "../components"
import { SubmitButton } from "../components"
import { TiTick } from "react-icons/ti";
import Stl from "../css-pocket/center";



const ForgetPassword = () => {

    const actionData = useActionData();

    return (
        <>
            <Navbar />
            <Stl>
                <div className="form-container">
                    <Form method='post' className="form">
                        {actionData?.confirmOtp ? <div className="confirmed">
                            <p className="info"><span><TiTick color="#009cde" size={30} />
                            </span>{actionData.confirmOtp}</p></div> : <p>Enter your registered email address</p>}
                        <FormRow
                            type="email"
                            name="email"
                            labelText=" "
                            maxLength={100}
                            required
                            value={actionData?.confirmOtp && ''}
                        />
                        {actionData?.errMsg && <p className="error" >{actionData.errMsg}</p>}
                        <SubmitButton />
                    </Form></div></Stl></>
    )
}

export default ForgetPassword;



