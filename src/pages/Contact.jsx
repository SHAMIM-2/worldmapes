import "./pagesCss/Contact.css"
export const Contact = () => {
    const submitefun = (e) => {
        console.log(e.entries());
        const inputdata = Object.fromEntries(e.entries());
        console.log(inputdata)
    };
    return(<section className="contact-main">
        <div className="contener">
            <div className="contact-div">
                <div className="contact-top">
                    <h4>contact use</h4>
                </div>
                <div className="contact-buttom">
                    <form action={submitefun}>
                        <input type="text" className="contact-name" placeholder="enter you name " name="username" required autoComplete="false"/><br />
                        <input type="email" className="contact-email" placeholder="enter you name " name="useremail" required autoComplete="false"/><br />
                        <textarea type="textarea" rows="10" className="contact-mass" placeholder="enter you name " name="textarea" required autoComplete="false" /><br />
                        <button className="btn" type="submit"> send</button>
                    </form>
                </div>
            </div>
        </div>
    </section>)
}