import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa6';

const FindUs = () => {
    return (
        <div>
            <h2 className='font-bold mb-5'> Find Us on</h2>
            <div className="w-full grid grid-cols-1 gap-y-3">
            <button className="btn bg-base-100 join-item justify-start">
              <FaFacebook></FaFacebook>  Facebook</button>
            <button className="btn bg-base-100 join-item justify-start">
              <FaTwitter></FaTwitter>  Twitter</button>
            <button className="btn bg-base-100 join-item justify-start">
               <FaInstagram></FaInstagram> Instagram</button>
            </div>

        </div>
    );
};

export default FindUs;