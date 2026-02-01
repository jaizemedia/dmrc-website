const FormPage = () => {
  return (
    <div style={{ paddingTop: "90px" }}>
      <iframe
        src="https://docs.google.com/forms/d/e/1FAIpQLSe_mYmCjXzuOmZWXrQqMC9F8LFPKHJ4eKW59I2Xl72xFZSQ_w/viewform?embedded=true"
        style={{
          width: "100%",
          minHeight: "1200px", // page scrolls, footer stays visible
          border: "none",
          display: "block",
        }}
        loading="lazy"
        title="Google Form"
      >
        Loading…
      </iframe>
    </div>
  );
};

export default FormPage;
