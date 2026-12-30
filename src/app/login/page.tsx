export default function LoginPage() {
    return (
        <section className="login-box">
            <form className="login-form">
                <h2 className="title-font">로그인</h2>
                <div className="field-group">
                    <label htmlFor="user-id">아이디</label>
                    <input id="user-id" type="text" 
                    required autoComplete="username" autoFocus 
                    placeholder="아이디를 입력해주세요."/>
                </div>
                <div className="field-group">
                    <label htmlFor="user-pw">비밀번호</label>
                    <input id="user-pw" type="password" 
                    required autoComplete="current-password"
                    placeholder="비밀번호를 입력해주세요."/>
                </div>
                <button type="submit" className="btn-login">로그인</button>
            </form>
        </section>
    );
}