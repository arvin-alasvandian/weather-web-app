function Footer() {
    return (
      <footer className="fixed bottom-0 left-0 w-full bg-gray-100 text-gray-600 py-4 border-t border-gray-300 z-50">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-center sm:text-left mb-2 sm:mb-0">
            &copy; {new Date().getFullYear()} Arwin Alasvandian Shekari. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="text-sm hover:text-blue-600 transition duration-300 ease-in-out">
              Privacy
            </button>
            <button className="text-sm hover:text-blue-600 transition duration-300 ease-in-out">
              Terms
            </button>
            <button className="text-sm hover:text-blue-600 transition duration-300 ease-in-out">
              Support
            </button>
          </div>
        </div>
      </footer>
    );
  }
  
  export default Footer;
  