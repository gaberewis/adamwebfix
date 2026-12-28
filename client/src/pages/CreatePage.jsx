import { Form, Link, useActionData, useNavigation } from 'react-router-dom';
import { FormRow, FormRowSelect, SubmitButton, currencies } from '../components';
import Stl from '../css-pocket/create-edit';
import { useState, useMemo } from 'react';
import { RiDashboardFill, RiAddBoxFill } from 'react-icons/ri';
import { TiDelete } from 'react-icons/ti';
import { DashboardContext } from './Dashboard';

const ORDER_CONTACT = ['whatsapp', 'phone', 'email'];
const MAX_SPECS = 10;
const emptySpec = () => ({ id: crypto.randomUUID(), spec: '', details: '' });

const CreatePage = () => {
    const { user } = DashboardContext();
    const action = useActionData();
    const navigation = useNavigation();
    const isSubmitting = navigation.state === 'submitting';

    const [specification, setSpecification] = useState([]);
    const canAddMore = specification.length < MAX_SPECS;

    const addSpecification = () =>
        setSpecification((prev) => (prev.length >= MAX_SPECS ? prev : [...prev, emptySpec()]));

    const deleteSpec = (id) =>
        setSpecification((prev) => prev.filter((item) => item.id !== id));

    const updateSpec = (id, field, value) =>
        setSpecification((prev) =>
            prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
        );

    // Send only filled rows, and strip the client-only `id`.
    const specPayload = useMemo(
        () =>
            JSON.stringify(
                specification
                    .filter((s) => s.spec.trim() || s.details.trim())
                    .map(({ spec, details }) => ({ spec: spec.trim(), details: details.trim() }))
            ),
        [specification]
    );

    return (
        <Stl>
            <Link to="/dashboard" className="back-link">
                <RiDashboardFill color='#2563EB'/> Back to dashboard
            </Link>

            <header className="page-head">
                <h1>Add a product</h1>
                <p>Fill in the details customers will see on your product page.</p>
            </header>

            <Form method="post" className="form" encType="multipart/form-data">
                <fieldset className="section">
                    <legend>Product</legend>
                    <FormRow
                        type="file"
                        name="images"
                        labelText="Product images"
                        accept="image/*"
                        multiple
                        required
                    />
                    <div className="grid">
                        <FormRow type="text" name="company" labelText="Company / business name" maxLength={100} required />
                        <FormRow type="text" name="product" labelText="Product name" maxLength={100} required />
                    </div>
                    <textarea
                        className="form-textarea"
                        name="description"
                        maxLength={1000}
                        placeholder="Describe your product..."
                        aria-label="Product description"
                        required
                    />
                </fieldset>

                <fieldset className="section">
                    <legend>Pricing</legend>
                    <div className="grid ">
                        <FormRow type="number" name="price" labelText="Price"  step="0.01" mon="0" inputMode="decimal" required />
                        <FormRow type="number" name="discount" labelText="Price before discount (optional)"  step="0.01" mon="0" inputMode="decimal" />
                        <FormRowSelect name="currency" list={currencies} labelText="Currency" />
                    </div>
                </fieldset>

                <fieldset className="section">
                    <legend>Contact &amp; orders</legend>
                    <div className="grid">
                        <FormRow type="tel" name="phone" labelText="Phone number"  autoComplete="tel"  placeholder="+001 1234 5678" required />
                        <FormRow type="tel" name="whatsapp" labelText="WhatsApp number" autoComplete="tel" placeholder="+001 1234 5678" required />
                        <FormRow type="email" name="email" labelText="Email" required />
                        <FormRowSelect name="order" list={ORDER_CONTACT} labelText="Receive orders by" />
                    </div>
                    <textarea
                        className="form-textarea"
                        name="address"
                        maxLength={3000}
                        placeholder="Business address (optional)"
                        aria-label="Business address (optional)"
                    />
                </fieldset>

                <fieldset className="section">
                    <legend>
                        Specifications <span className="count">{specification.length}/{MAX_SPECS}</span>
                    </legend>

                    {specification.length === 0 && (
                        <p className="empty">
                            No specifications yet. Add details like size, color, or material.
                        </p>
                    )}

                    {specification.map((item, index) => (
                        <div className="spec" key={item.id}>
                            <button
                                type="button"
                                className="spec-delete"
                                onClick={() => deleteSpec(item.id)}
                                aria-label={`Remove specification ${index + 1}`}
                            >
                                <TiDelete size={22} />
                            </button>
                            <input
                                className="form-input"
                                maxLength={100}
                                placeholder="Specification"
                                aria-label={`Specification ${index + 1} name`}
                                value={item.spec}
                                onChange={(e) => updateSpec(item.id, 'spec', e.target.value)}
                            />
                            <textarea
                                className="form-textarea"
                                maxLength={300}
                                placeholder="Details"
                                aria-label={`Specification ${index + 1} details`}
                                value={item.details}
                                onChange={(e) => updateSpec(item.id, 'details', e.target.value)}
                            />
                        </div>
                    ))}

                    {canAddMore ? (
                        <button type="button" className="add-spec" onClick={addSpecification}>
                            <RiAddBoxFill size={20} />
                            {specification.length < 1 ? 'Add specification' : 'Add another'}
                        </button>
                    ) : (
                        <p className="empty">You've reached the maximum of {MAX_SPECS} specifications.</p>
                    )}
                </fieldset>

                <input type="hidden" name="specification" value={specPayload} />
                <input type="hidden" name="userid" value={user.userId} />

                {action?.errMsg && (
                    <p className="error" role="alert">
                        {action.errMsg}
                    </p>
                )}

                <SubmitButton disabled={isSubmitting} />
            </Form>
        </Stl>
    );
};

export default CreatePage;
