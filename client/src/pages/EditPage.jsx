import { Form, Link, useActionData, useLoaderData, useNavigation } from 'react-router-dom';
import { FormRow, FormRowSelect, SubmitButton, currencies } from '../components';
import Stl from '../css-pocket/create-edit';
import { useState, useMemo } from 'react';
import { RiDashboardFill, RiAddBoxFill } from 'react-icons/ri';
import { TiDelete } from 'react-icons/ti';

const ORDER_CONTACT = ['phone', 'whatsapp', 'email'];
const MAX_SPECS = 10;
const emptySpec = () => ({ id: crypto.randomUUID(), spec: '', details: '' });

const EditPage = () => {
    const { page } = useLoaderData();
    const action = useActionData();
    const navigation = useNavigation();
    const isSubmitting = navigation.state === 'submitting';

    const {
        company, product, price, discount, currency, description,
        phone, email, whatsapp, address, order, specification, images,
    } = page;

    // Give every existing spec a stable client-side id so rows keep their
    // own state when another row is deleted.
    const [specs, setSpecs] = useState(() =>
        (specification ?? []).map(({ spec, details }) => ({
            id: crypto.randomUUID(),
            spec: spec ?? '',
            details: details ?? '',
        }))
    );
    const canAddMore = specs.length < MAX_SPECS;

    const addSpecification = () =>
        setSpecs((prev) => (prev.length >= MAX_SPECS ? prev : [...prev, emptySpec()]));

    const deleteSpec = (id) => setSpecs((prev) => prev.filter((item) => item.id !== id));

    const updateSpec = (id, field, value) =>
        setSpecs((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));

    const specPayload = useMemo(
        () =>
            JSON.stringify(
                specs
                    .filter((s) => s.spec.trim() || s.details.trim())
                    .map(({ spec, details }) => ({ spec: spec.trim(), details: details.trim() }))
            ),
        [specs]
    );

    // Works whether images are stored as strings or as { url } objects.
    const currentImages = (images ?? [])
        .map((img) => (typeof img === 'string' ? img : img?.url))
        .filter(Boolean);

    return (
        <Stl>
            <Link to="/dashboard" className="back-link">
                <RiDashboardFill  color='#2563EB' /> Back to dashboard
            </Link>

            <header className="page-head">
                <h1>Edit product</h1>
                <p>Update the details customers see on your product page.</p>
            </header>

            <Form method="post" className="form" encType="multipart/form-data">
                <fieldset className="section">
                    <legend>Product</legend>

                    {currentImages.length > 0 && (
                        <div className="current-images">
                            {currentImages.map((src, i) => (
                                <img key={src} src={src} alt={`Current product image ${i + 1}`} loading="lazy" />
                            ))}
                        </div>
                    )}
                    <FormRow
                        type="file"
                        name="images"
                        labelText="Replace product images (optional)"
                        accept="image/*"
                        multiple
                    />
                    <div className="grid">
                        <FormRow type="text" name="company" labelText="Company / business name" maxLength={100} defaultValue={company} />
                        <FormRow type="text" name="product" labelText="Product name" maxLength={100} defaultValue={product} />
                    </div>
                    <textarea
                        className="form-textarea"
                        name="description"
                        maxLength={1000}
                        placeholder="Describe your product..."
                        aria-label="Product description"
                        defaultValue={description}
                    />
                </fieldset>

                <fieldset className="section">
                    <legend>Pricing</legend>
                    <div className="grid ">
                        <FormRow type="number" name="price" labelText="Price" step="0.01" min="0" inputMode="decimal" defaultValue={price} />
                        <FormRow type="number" name="discount" labelText="Price before discount (optional)" step="0.01" min="0" inputMode="decimal" defaultValue={discount} />
                        <FormRowSelect name="currency" labelText="Currency" list={currencies} defaultValue={currency} />
                    </div>
                </fieldset>

                <fieldset className="section">
                    <legend>Contact &amp; orders</legend>
                    <div className="grid">
                        <FormRow type="tel" name="phone" labelText="Phone number"  autoComplete="tel"  defaultValue={phone} />
                        <FormRow type="tel" name="whatsapp" labelText="WhatsApp number" autoComplete="tel" defaultValue={whatsapp} />
                        <FormRow type="email" name="email" labelText="Email" defaultValue={email} />
                        <FormRowSelect name="order" list={ORDER_CONTACT} labelText="Receive orders by" defaultValue={order} />
                    </div>
                    <textarea
                        className="form-textarea"
                        name="address"
                        maxLength={3000}
                        placeholder="Business address (optional)"
                        aria-label="Business address (optional)"
                        defaultValue={address}
                    />
                </fieldset>

                <fieldset className="section">
                    <legend>
                        Specifications <span className="count">{specs.length}/{MAX_SPECS}</span>
                    </legend>

                    {specs.length === 0 && (
                        <p className="empty">
                            No specifications yet. Add details like size, color, or material.
                        </p>
                    )}

                    {specs.map((item, index) => (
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
                                placeholder="Specification (e.g. Color)"
                                aria-label={`Specification ${index + 1} name`}
                                value={item.spec}
                                onChange={(e) => updateSpec(item.id, 'spec', e.target.value)}
                            />
                            <textarea
                                className="form-textarea"
                                maxLength={300}
                                placeholder="Details (e.g. Matte black)"
                                aria-label={`Specification ${index + 1} details`}
                                value={item.details}
                                onChange={(e) => updateSpec(item.id, 'details', e.target.value)}
                            />
                        </div>
                    ))}

                    {canAddMore ? (
                        <button type="button" className="add-spec" onClick={addSpecification}>
                            <RiAddBoxFill size={20} />
                            {specs.length < 1 ? 'Add specification' : 'Add another'}
                        </button>
                    ) : (
                        <p className="empty">You've reached the maximum of {MAX_SPECS} specifications.</p>
                    )}
                </fieldset>

                <input type="hidden" name="specification" value={specPayload} />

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

export default EditPage;
