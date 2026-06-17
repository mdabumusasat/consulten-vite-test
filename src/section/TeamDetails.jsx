
import React from "react";
import { Link } from "react-router-dom";
import ProgressBar from '../lib/ProgressBar2';
import teamDetailsImg from "../../assets/images/home-1/inner/tm-details.png";
import iconImg from "../../assets/images/home-1/inner/icon-img.png";
import iconImg2 from "../../assets/images/home-1/inner/icon-img2.png";
import iconImg3 from "../../assets/images/home-1/inner/icon-img3.png";

export default function TeamDetailsSection() {

  return (
      <section className="team-details-section">
        <div className="auto-container">
          <div className="row">
            <div className="image-column col-lg-4">
             <div className="inner-box">
                  <div className="image-box">
                        <figure className="image"><Link to="/team-details"><img className="w-100" src={teamDetailsImg} alt="Image"/></Link></figure>
                    </div>
                    <div className="content-box">
                        <div className="team-title">
                           <div className="h4 title">Jessica Brown</div>
                           <div className="text">Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium most doloremque laudantium</div>
                       </div>
                       <div className="email">
                          <div className="h5 title">Email:</div>
                          <div className="text">jackson.graham@example.com</div>
                       </div>
                       <div className="location">
                          <div className="h5 title">Location:</div>
                          <div className="text">6391 Elgin St. Celina, Delaware 10299</div>
                       </div>
                       <div className="website">
                          <div className="h5 title">Website:</div>
                          <div className="text">www.exampleyourdomain.com</div>
                       </div>
                    </div>
                 </div>
            </div>  
            <div className="content-column col-lg-8">
              <div className="inner-box">
                <div className="col-lg-12">           
                  <div className="team-content">
                    <p className="team-desc pb-15"><span className="drop-cap">B</span> ut I must explain to you how all this mistaken idea of denouncing pleasure and praising pain ill give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault </p>
                    <p className="team-desc">At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga Et harum quidem rerum facilis est et expedita distinctio.</p>
                  </div>
                  <div className="expert-title"><div className="h3 title">Personal Skills</div></div>
                  <div className="skills">
                    <div className="skill-item upper2">
                      <div className="skill-header">
                        <div className="skill-title">Facial Treatment</div>
                      </div>
                      <ProgressBar targetPercentage={70} />
                    </div>
                    <div className="skill-item upper2">
                      <div className="skill-header">
                        <div className="skill-title">Thai Massage</div>
                      </div>
                      <ProgressBar targetPercentage={89} />
                    </div>
                    <div className="skill-item upper2">
                      <div className="skill-header">
                        <div className="skill-title">Sauna Relax</div>
                      </div>
                      <ProgressBar targetPercentage={78} />
                    </div>
                  </div>
                  <div className="expert-title">
                    <div className="h3 title">Achievements</div>
                  </div>
                  <div className="expert-desc">
                    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occupation</p>
                  </div>
                      <div className="icon-box">
                          <figure className="image"><img src={iconImg3} alt="Image"/></figure>
                          <div className="icon-content">
                              <div className="h6 sub-title">2015-2017</div>
                              <div className="h6 title">Lead Generation Legend</div>
                              <div className="text">there's a company called Lead Gen Legends that specializes in helping businesses grow by generating high-quality leads tailored strategies.</div>
                          </div>
                      </div>
                      <div className="icon-box">
                          <figure className="image"><img src={iconImg2} alt="Image"/></figure>
                          <div className="icon-content">
                              <div className="h6 sub-title">2015-2017</div>
                              <div className="h6 title">Lead Generation Legend</div>
                              <div className="text">there's a company called Lead Gen Legends that specializes in helping businesses grow by generating high-quality leads tailored strategies.</div>
                          </div>
                      </div>
                      <div className="icon-box">
                          <figure className="image"><img src={iconImg} alt="Image"/></figure>
                          <div className="icon-content">
                              <div className="h6 sub-title">2015-2017</div>
                              <div className="h6 title">Lead Generation Legend</div>
                              <div className="text">there's a company called Lead Gen Legends that specializes in helping businesses grow by generating high-quality leads tailored strategies.</div>
                          </div>
                      </div>
                      <div className="expert-title pt-20">
                    <div className="h3 title">Contact Me</div>
                  </div>
                  <div className="expert-desc">
                    <p>I’d love to hear from you! Whether you're looking for help with digital marketing, want to collaborate on a new idea, or simply have a question, feel free to reach out.</p>
                  </div>
                  <div className="contact-form-four pt-10">
                    <form id="contact_form" name="contact_form">
                      <div className="row">
                        <div className="form-group col-lg-6 col-md-6 col-sm-12">
                          <input name="form_name" className="form-control" type="text" placeholder="Your Name"/>
                        </div>
                        <div className="form-group col-lg-6 col-md-6 col-sm-12">
                          <input name="form_email" className="form-control required email" type="email" placeholder="Email Address"/>
                        </div>
                        <div className="form-group col-lg-6 col-md-6 col-sm-12">
                          <input name="form_subject" className="form-control required" type="text" placeholder="Subject"/>
                        </div>
                        <div className="form-group col-lg-6 col-md-6 col-sm-12">
                          <input name="form_phone" className="form-control" type="text" placeholder="Phone"/>
                        </div>
                        <div className="form-group col-lg-12 col-md-12 col-sm-12">
                          <textarea name="form_message" className="form-control required" rows={7} placeholder="Write a Message"></textarea>
                        </div>
                        <div className="form-group col-lg-12 col-md-12 col-sm-12">
                          <div className="btn-box">
                            <input name="form_botcheck" className="form-control" type="hidden" />
                            <button type="submit" className="theme-btn-main" data-loading-text="Please wait...">
                              <span className="theme-btn-arrow-left"><i className="fa fa-arrow-right"></i></span>
                              <span className="theme-btn">Send a message</span>
                              <span className="theme-btn-arrow-right"><i className="fa fa-arrow-right"></i></span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>            
          </div>
        </div>
      </section>
  );
}