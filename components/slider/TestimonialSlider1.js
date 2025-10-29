'use client'
import Link from "next/link"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
  modules: [Autoplay, Pagination, Navigation],
  slidesPerView: 1,
  spaceBetween: 30,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  loop: true,

  // Navigation
  navigation: {
    nextEl: '.h1n',
    prevEl: '.h1p',
  },

  // Pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  breakpoints: {
    320: {
      slidesPerView: 1,
      // spaceBetween: 30,
    },
    575: {
      slidesPerView: 1,
      // spaceBetween: 30,
    },
    767: {
      slidesPerView: 1,
      // spaceBetween: 30,
    },
    991: {
      slidesPerView: 1,
      // spaceBetween: 30,
    },
    1199: {
      slidesPerView: 1,
      // spaceBetween: 30,
    },
    1350: {
      slidesPerView: 1,
      // spaceBetween: 30,
    },
  }
}
export default function TestimonialSlider1() {
  return (
    <>
      <Swiper {...swiperOptions} className="single-item-carousel owl-carousel owl-theme owl-dots-none owl-nav-none">
        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">

            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}

              <p>“Rapha Rehab provided exceptional care and support throughout my physiotherapy sessions. The team’s professionalism and personalized approach helped me recover faster than I expected.”</p>
              {/* <div className="author-box">
                      <figure className="author-thumb"><img src="assets/images/resource/testimonial-1.png" alt="" /></figure>
                      <ul className="rating clearfix">
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="far fa-star"></i></li>
                      </ul>
                      <h3>Robert Fox</h3>
                      <span className="designation">Dog Trainer</span>
                    </div> */}
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“The hand massage therapy at Rapha Rehab was incredibly effective in relieving my pain and tension. The therapists are skilled and truly caring.”</p>
              {/* <div className="author-box">
                      <figure className="author-thumb"><img src="assets/images/resource/testimonial-1.png" alt="" /></figure>
                      <ul className="rating clearfix">
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="far fa-star"></i></li>
                      </ul>
                      <h3>Robert Fox</h3>
                      <span className="designation">Dog Trainer</span>
                    </div> */}
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“I highly recommend Rapha Rehab for anyone looking for top-quality physio services in Mississauga. The modern equipment and expert staff make a real difference.”</p>
              {/* <div className="author-box">
                      <figure className="author-thumb"><img src="assets/images/resource/testimonial-1.png" alt="" /></figure>
                      <ul className="rating clearfix">
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="far fa-star"></i></li>
                      </ul>
                      <h3>Robert Fox</h3>
                      <span className="designation">Dog Trainer</span>
                    </div> */}
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“Excellent waterfront physio and rehab services. The calming environment combined with expert care made my rehabilitation a comfortable and successful experience.”</p>
              {/* <div className="author-box">
                      <figure className="author-thumb"><img src="assets/images/resource/testimonial-1.png" alt="" /></figure>
                      <ul className="rating clearfix">
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="far fa-star"></i></li>
                      </ul>
                      <h3>Robert Fox</h3>
                      <span className="designation">Dog Trainer</span>
                    </div> */}
            </div>
          </div>
        </SwiperSlide>


        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
               <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“This physiotherapy clinic has an excellent rate. I would give them even more than 5 stars if I could. I had neck and back injuries, and I can already see the improvement. Dhanya is patient and explains everything to me in detail. She also pays close attention to details and genuinely cares about her clients. I highly recommend them.”</p>
              {/* <div className="author-box">
                      <figure className="author-thumb"><img src="assets/images/resource/testimonial-1.png" alt="" /></figure>
                      <ul className="rating clearfix">
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="far fa-star"></i></li>
                      </ul>
                      <h3>Robert Fox</h3>
                      <span className="designation">Dog Trainer</span>
                    </div> */}
            </div>
          </div>
        </SwiperSlide>


        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“After a severe sciatica flare up, physiotherapist Dhanya Prashant was able to get me fully recovered within a few sessions! This was the fastest recovery time I had ever experienced, and I am incredibly grateful for the diligent and thorough follow up and long term management plan she put together for me. I highly recommend this clinic, the end to end experience was incredibly positive.”</p>
              {/* <div className="author-box">
                      <figure className="author-thumb"><img src="assets/images/resource/testimonial-1.png" alt="" /></figure>
                      <ul className="rating clearfix">
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="far fa-star"></i></li>
                      </ul>
                      <h3>Robert Fox</h3>
                      <span className="designation">Dog Trainer</span>
                    </div> */}
            </div>
          </div>
        </SwiperSlide>


        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“Excellent service by ChandraBabu. He has immense knowledge about muscles and nerves, I went for shoulder discomfort and he was able to cure it completely within few sessions.
                I recommend everyone to consult him if you have any pain in shoulders 😊</p>
              {/* <div className="author-box">
                      <figure className="author-thumb"><img src="assets/images/resource/testimonial-1.png" alt="" /></figure>
                      <ul className="rating clearfix">
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="fas fa-star"></i></li>
                        <li><i className="far fa-star"></i></li>
                      </ul>
                      <h3>Robert Fox</h3>
                      <span className="designation">Dog Trainer</span>
                    </div> */}
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“Mr. Babu is the absolute best! If you suffer from acute/chronic pain and deep tissue massages are the only thing that give you relief, you must visit him! He actually listens to your needs and delivers every single time. Probably one of the very few RMTs that actually works on areas you ask them to and even focuses on areas that need more attention. He is truly gifted, extremely thorough and professional.”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
               <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“I have been coming here for years and the service is highly professional. The therapist is very knowledgeable and always seem to be able to treat my pain or discomfort with 100% success. Total confidence in what he does. Awesome, great customer service, great personality.”</p>
            </div>
          </div>
        </SwiperSlide>


        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“This is the only physio/massage place I recommend to anyone. I have referred many people here and they’re always happy. He WILL fix your problem, he’s fantastic.”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
               <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“Excellent massage therapy experience on every visit with Babu at the Morningside location. Been with him for  many years.I must say he is very professional and attacks the root cause of my pain issues.His expertise and knowledge shared as towards  my self care after my   mva has improved tremendously. I call him " gifted hands "Very best to you Babu with your TLC you share with your patients 🙏keep it up”</p>
            </div>
          </div>
        </SwiperSlide>


        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“I've been going to this clinic for years. They don't care at all about the money they are receiving, they care about getting you better. The masseuse and physiotherapist are amazing there. Very grateful to have found this place. Lovely people.”</p>
            </div>
          </div>
        </SwiperSlide>


        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“THE BEST! Excellent staff, very professional & great knowledge. The physiotherapist Dhanya was able to help me become pain free.
                I am very happy I found this clinic.”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“I have had a number of massages done as well as physio to help with my backpain that I have received due to physical labor job. I felt improvements after a few sessions as well as less tension in my back. Staff is friendly, would recommend.”</p>
            </div>
          </div>
        </SwiperSlide>


        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“Exceptional service by Mr. Babu who has vast experience in pain management. I am the Founder & CEO of TDF Cricket Club and most of the players from my club are his clients.”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“Excellent service. (Massage therapy, physiotherapy and reflexology). Even though it's far for us my husband and I  continue with Rapha physiotherapy due to their outstanding service.”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“I had shoulder and lower back pain, few massage sessions with Babu, should pain has gone and lower back pain has become less. Nice and friendly environment.
                Highly recommend 👍🏻 …”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“I highly recommended this clinic. Physiotherapist and Massage therapist with whom I have worked have been very knowledgeable and supportive. Clinic is also immaculate and effectively run. They have helped me to reduce pain and regain my overall strength and flexibility.
                Thank you so much👍”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“I visited this place for lower back pain and the treatment was excellent. I am regular to gym now without any back pain issues. Thanks to the El Rapha team!!”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“Excellent clinic in Etobicoke.  Friendly and knowledgeable staff.  They actually treat you for an hour and not 10-15 minutes like another place I went to in Etobicoke, and for a lesser fee.”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“I really appreciate the service provided by all practitioners - Mr.Babu, Dhanya, Deepa.
                You are all amazing, and I would not go anywhere else since I found this place. Big Thanks to all.”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“The therapist was excellent in his massage and he helped a lot with managing my wrist and whole body pain.”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“This place provided on-time service for an emergency and the doctor fixed my bad shoulder within an hour! Highly recommended highly knowledgeable in his field”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“My first time to do reflexology massage and the therapist did the great job 😉😊 i recommend you guys to come here,
                And staff are very nice and helpful”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“Went to the Physiotherapist and was really pleased with both her knowledge and efforts. Going to return next week”</p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide className="slide-item">
          <div className="testimonial-block-one">
            <div className="inner-box">
              <ul className="rating clearfix mb_15 d-flex gap-2">
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
                <li><i className="fas fa-star"></i></li>
              </ul>
              {/* <div className="icon-box"><i className="icon-23"></i></div> */}
              <p>“Excellent service, attention and results, friendly people, highly recommended”</p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </>
  )
}
