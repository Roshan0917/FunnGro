import {
FaFacebook,
FaInstagram,
FaLinkedin,
FaTwitter
} from "react-icons/fa";

function Footer() {
  return (

<footer className="footer">

<div className="footer-container">

<div>

<h2>Funngro</h2>

<p>
Connecting Companies with
talented teenagers across India.
</p>

</div>

<div>

<h3>Quick Links</h3>

<p>Company</p>
<p>Teen</p>
<p>About</p>
<p>Privacy Policy</p>

</div>

<div>

<h3>Follow Us</h3>

<div className="socials">

<FaFacebook />

<FaInstagram />

<FaLinkedin />

<FaTwitter />

</div>

</div>

</div>

<hr />

<p className="copyright">

© 2026 Funngro.
All Rights Reserved.

</p>

</footer>

  );
}

export default Footer;