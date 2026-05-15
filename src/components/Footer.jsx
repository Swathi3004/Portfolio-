const Footer = ({ darkMode }) => {
  return (
    <footer
      className={`text-center py-5 ${
        darkMode ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700"
      }`}
    >
      &copy; 2026 Swathi N
    </footer>
  )
}

export default Footer
