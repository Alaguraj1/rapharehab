import Link from 'next/link';
import React from 'react';
import Image from "next/image";



export default function WhyChooseUsSection() {
  return (
    <section className="chooseus-section">
      <div className="bg-layer">
        <Image
          // loader={exportableLoader}
          src="/assets/images/home/why-choose/why-choose-right.webp"
          alt="Physiotherapy at Rapharehab"
          fill
          style={{ objectFit: "cover" }}
        />
      </div>


      <div className="pattern-layer">
        <Image
          // loader={exportableLoader}
          src="/assets/images/shape/shape-12.webp"
          alt="Physiotherapy at Rapharehab"
          fill
          style={{ objectFit: "cover" }}
        />
      </div>


      <div className="auto-container">
        <div className="row clearfix">
          <div className="col-lg-8 col-md-12 col-sm-12 content-column">
            <div className="content-box">
              <div className="sec-title light mb_50">
                {/* <span className="sub-title">Why Choose Us</span> */}
                <h2>WHY CHOOSE ETOBICOKE PHYSIOTHERAPY</h2>
                <p className='sub-title-2'>Physiotherapy Etobicoke – We are a team of health care professionals provide physiotherapy, massage therapy services in etobicoke assist you in improving your health.</p>
              </div>
              <div className="row clearfix">
                <div className="col-lg-6 col-md-6 chooseus-block">
                  <div className="chooseus-block-one">
                    <div className="inner-box">
                      <div className="icon-box"><img src="/assets/images/home/why-choose/expert-team.webp" alt="Expert Team" /></div>
                      <h3>Expert Team</h3>
                      <p>At Etobicoke Physiotherapy, we have expert team of professionals.</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 chooseus-block">
                  <div className="chooseus-block-one">
                    <div className="inner-box">
                      <div className="icon-box"><img src="/assets/images/home/why-choose/understand.webp" alt="Understand your Pain" /></div>
                      <h3>Understand your Pain</h3>
                      <p>Etobicoke physiotherapy offer Treatment for faster recovery.</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 chooseus-block">
                  <div className="chooseus-block-one">
                    <div className="inner-box">
                      <div className="icon-box"><img src="/assets/images/home/why-choose/ready.webp" alt="Ready To Go" /></div>
                      <h3>Ready To Go</h3>
                      <p>Flexible opening hours conveniently located in etobicoke.</p>
                    </div>
                  </div>
                </div>
                {/* <div className="col-lg-6 col-md-6 col-sm-12 chooseus-block">
                  <div className="chooseus-block-one">
                    <div className="inner-box">
                      <div className="icon-box"><i className="icon-20"></i></div>
                      <h3>24/7 Services</h3>
                      <p>Amet minim mollit non deserunt aliqua dolor do amet sint.</p>
                    </div>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
