import React from 'react';
import { Link } from 'react-router';

const Error = () => {
    return (
        <div>
            <p>this is error 1</p>
            <Link to='/' className='btn btn-primary'>Home</Link>
        </div>
    );
};

export default Error;