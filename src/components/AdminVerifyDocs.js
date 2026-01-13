const AdminVerifyDocs = () => {
  const docs = JSON.parse(localStorage.getItem("driverDocs"));

  const updateStatus = (newStatus) => {
    docs.status = newStatus;
    localStorage.setItem("driverDocs", JSON.stringify(docs));
    alert(`Documents ${newStatus}`);
  };

  if (!docs) {
    return <p style={{ padding: "20px" }}>No documents submitted yet.</p>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h2>📋 Driver Document Verification</h2>

      <p><strong>Driver:</strong> {docs.driver}</p>
      <p><strong>License:</strong> {docs.license}</p>
      <p><strong>RC:</strong> {docs.rc}</p>
      <p><strong>Insurance:</strong> {docs.insurance}</p>
      <p><strong>Status:</strong> {docs.status}</p>

      <button onClick={() => updateStatus("Approved")}>
        ✅ Approve
      </button>

      <button
        onClick={() => updateStatus("Rejected")}
        style={{ marginLeft: "10px" }}
      >
        ❌ Reject
      </button>
    </div>
  );
};

export default AdminVerifyDocs;
