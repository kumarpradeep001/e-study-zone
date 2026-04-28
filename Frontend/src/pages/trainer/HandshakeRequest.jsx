import React from "react";

const HandshakeRequest = () => {
 

  return (
    <div className="container mt-4">
      <h4 className="mb-3">Handshake Requests</h4>
      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Sr.No.</th>
            <th>UserId</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          
            <tr key=''>
              <td>1</td>
              <td>0001</td>
              <td>xyz@gmail.com</td>
              <td>
                <button className="btn btn-success btn-sm me-2">Accept</button>
                <button className="btn btn-danger btn-sm">Reject</button>
              </td>
            </tr>
          
        </tbody>
      </table>
    </div>
  );
};

export default HandshakeRequest;
