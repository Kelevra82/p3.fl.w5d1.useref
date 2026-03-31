import React, { useEffect, useRef } from "react";

export const ProductLanding = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const productRef = useRef(null);

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  const handleCapture = (e) => {
    e.preventDefault();

    const fullName = nameRef.current.value;
    const email = emailRef.current.value;
    const productModel = productRef.current.value;

    alert(
      `Form submitted successfully!
      Name: ${fullName}
      Email: ${email}
      Product Model: ${productModel}
      `,
    );

    nameRef.current.value = "";
    emailRef.current.value = "";
    productRef.current.value = "Standard";

    nameRef.current.focus();
  };

  return (
    <>
      <div className="container">
        <form
          className="mt-5"
          onSubmit={handleCapture}
        >
          <h2 className="text-center">Product Landing</h2>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              ref={nameRef}
              type="text"
              className="form-control"
              placeholder="Full Name"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              ref={emailRef}
              type="email"
              className="form-control"
              placeholder="Email"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Product Model</label>
            <select
              ref={productRef}
              className="form-select"
            >
              <option>Standard</option>
              <option>Pro</option>
              <option>Ultra</option>
            </select>
          </div>

          <button className="btn btn-success">Submit</button>
        </form>
      </div>
    </>
  );
};
