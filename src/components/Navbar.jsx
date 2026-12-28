function Navbar(props) {
    return (
        <nav>
            <h2>{props.title}</h2>
            <p>{props.subtitle}</p>
        </nav>
    );
}

export default Navbar;