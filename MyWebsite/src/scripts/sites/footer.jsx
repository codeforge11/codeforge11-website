import { AboutMe } from "../data"

function Footer() {
  return (
    <footer className="footer">
      <span className="mono footerElement">
       Made with ☕ by ©{AboutMe.pseudonym} {new Date().getFullYear()}
      </span>

      <span className="mono footerElement">
        <a href="https://github.com/codeforge11/codeforge11-website.git">
          <span className="mono footerElementLink">Check source code here</span>
        </a>
      </span>

    </footer>
  )
}

export default Footer
