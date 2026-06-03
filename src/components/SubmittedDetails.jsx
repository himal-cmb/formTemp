const SubmittedDetails = ({ data }) => {
  if (!data) return null;

  return (
    <div className="submitted-details">
      <h3>Submitted Registration Details</h3>
      <div className="details-grid">
        <div className="details-label">Full Name:</div>
        <div className="details-value">{data.fullName}</div>

        <div className="details-label">Student ID:</div>
        <div className="details-value">{data.studentId}</div>

        <div className="details-label">Email Address:</div>
        <div className="details-value">{data.email}</div>

        <div className="details-label">Contact Number:</div>
        <div className="details-value">{data.contactNumber}</div>

        <div className="details-label">Academic Year:</div>
        <div className="details-value">{data.academicYear}</div>

        <div className="details-label">Participation Mode:</div>
        <div className="details-value">{data.participationMode}</div>

        <div className="details-label">Date of Birth:</div>
        <div className="details-value">{data.dob}</div>

        <div className="details-label">Gender:</div>
        <div className="details-value">{data.gender}</div>

        {data.idImageName && (
          <>
            <div className="details-label">ID Image Filename:</div>
            <div className="details-value">{data.idImageName}</div>
          </>
        )}

        {data.comments && (
          <>
            <div className="details-label">Special Requirements:</div>
            <div className="details-value">{data.comments}</div>
          </>
        )}
      </div>
    </div>
  );
};

export default SubmittedDetails;