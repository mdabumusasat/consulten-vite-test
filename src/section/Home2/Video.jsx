
import React, {useState} from "react";
import ModalVideo from 'react-modal-video';
import videoThumbnail from '../../assets/images/marketing-consulting/video-01.jpg';

export default function VideoSection() {
    const [isOpen, setOpen] = useState(false);
  return (
    <>
    <div
      className="video-wrapper video-one ks_fade_anim"
      data-delay=".3">
      <div className="image">
        <img
          src={videoThumbnail}
          alt="Video Thumbnail"
        />
      </div>
      <a
        onClick={() => setOpen(true)}
        className="video-icon video-popup"
        target="_blank"
        rel="noopener noreferrer">
        <i className="fas fa-play"></i>
        <i className="video-button-ripple"></i>
      </a>
    </div>
    <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="L61p2uyiMSo" onClose={() => setOpen(false)} />
    </>
  );
}