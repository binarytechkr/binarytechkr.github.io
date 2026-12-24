// 문의 메일 주소는 자동 수집을 막기 위해 HTML에 쓰지 않고, 방문자가 누를 때 만든다.
// 주소를 바꾸는 방법은 README의 "문의 메일 주소"에 있다.
//
// <a data-mail="open">   메일 앱을 연다.
// <a data-mail="show">   링크 글자를 주소로 바꾼다.
// <a data-mail="inline"> 링크 글자 뒤 괄호에 주소를 붙인다.
const encodedAddress = 'bW9jLmxpYW1nQDQwOGhjZXR5cmFuaWI=';

document.addEventListener('click', (event) => {
	const link = event.target instanceof Element ? event.target.closest('a[data-mail]') : null;
	if (!link || !event.isTrusted) return;
	event.preventDefault();

	const address = [...atob(encodedAddress)].reverse().join('');
	const { mail, subject } = link.dataset;
	const href = `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
	if (mail === 'open') {
		location.href = href;
		return;
	}

	link.textContent = mail === 'inline' ? `${link.textContent} (${address})` : address;
	link.href = href;
	link.removeAttribute('data-mail');
	// 화면 낭독기가 바뀐 글자를 다시 읽게 한다.
	link.blur();
	link.focus();
});
