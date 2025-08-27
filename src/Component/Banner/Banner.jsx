"use client"
import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader


const Banner = () => {
    return (
        <div >
            <Carousel autoPlay={true} infiniteLoop={true} showThumbs={false} interval={2000}>
                  <div>
                    <img className='h-[600px] bg-center bg-cover object-cover' src={"https://i.pinimg.com/736x/73/18/ab/7318ab5f3563ac357311d4501a8e1547.jpg"} />
                    {/* <p className="legend">Legend 1</p> */}
                </div>
                <div>
                    <img className='h-[600px] object-cover' src={"https://i.pinimg.com/736x/9d/2d/ac/9d2dacceeb9a6b3ba8a2761060d520ac.jpg"} />
                    {/* <p className="legend">Legend 2</p> */}
                </div>
                <div>
                    <img className='h-[600px] object-cover' src={"https://i.pinimg.com/736x/84/cf/cd/84cfcd4f036c91c566e7149f715ca12f.jpg"} />
                    {/* <p className="legend">Legend 3</p> */}
                </div>
            </Carousel>
        </div>
    );
};

export default Banner;