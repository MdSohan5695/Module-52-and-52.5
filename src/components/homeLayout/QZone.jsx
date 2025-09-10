import React from 'react';
import SwimmingImage from "../../assets/swimming.png";
import ClassImage from "../../assets/class.png";
import PlayGroundImage from "../../assets/playground.png";

const QZone = () => {
    return (
        <div className='bg-base-200 p-5' >
           <h1 className='font-bold mb-5'>Q-Zone</h1>
           <div className='space-y-5' >
            <img src={SwimmingImage} alt="" />
            <img src={ClassImage} alt="" />
            <img src={PlayGroundImage} alt="" />
           </div>
        </div>
    );
};

export default QZone;