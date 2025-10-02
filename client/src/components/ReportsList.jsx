import React from 'react';

const ReportsList = ({ user }) => {
    return (
        <div className="container mt-4">
            <div className="card">
                <div className="card-header">
                    <h4>Reports List</h4>
                </div>
                <div className="card-body">
                    <p>Reports will be displayed here for user: {user?.name}</p>
                    <div className="list-group">
                        <div className="list-group-item">Sample Report 1</div>
                        <div className="list-group-item">Sample Report 2</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReportsList;