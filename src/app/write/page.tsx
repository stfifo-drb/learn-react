export default function WritePage() {
    return (
        <section className="write-wrap">
            <form className="write-form">
                <h2 className="title-font">글쓰기</h2>
                <div className="field-group">
                    <label htmlFor="title-id">제목</label>
                    <input id="title-id" type="text"
                    required autoFocus 
                    placeholder="제목을 입력해주세요"/>
                </div>
                <div className="field-group">
                    <label htmlFor="write-body">본문</label>
                    <textarea id="write-body"
                    required
                    placeholder="내용을 입력해주세요"/>
                </div>
                <div className="form-actions">
                    <button type="button" className="btn-cancel">취소</button>
                    <button type="submit" className="btn-write">등록</button>
                </div>
            </form>
        </section>
    );
}