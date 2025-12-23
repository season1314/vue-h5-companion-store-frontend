import CryptoJS from './aes.js' 

const KEYwx = CryptoJS.enc.Utf8.parse("hnjbhg5t86dklio9");  
const IVwx = CryptoJS.enc.Utf8.parse("8ujhyuy698khgyt6");
 
export function Encryptwx(word) {
	let key = KEYwx
	let iv = IVwx
	let srcs = CryptoJS.enc.Utf8.parse(word);
	var encrypted = CryptoJS.AES.encrypt(srcs, key, {
		iv: iv,
		mode: CryptoJS.mode.CBC,
		padding: CryptoJS.pad.Pkcs7
	});

	return CryptoJS.enc.Base64.stringify(encrypted.ciphertext);
}

/**
 * AES 解密 ：字符串 key iv  返回base64
 *
 */
export function Decryptwx(word) {
	let key = KEYwx
	let iv = IVwx

	let base64 = CryptoJS.enc.Base64.parse(word);
	let src = CryptoJS.enc.Base64.stringify(base64);
	var decrypt = CryptoJS.AES.decrypt(src, key, {
		iv: iv,
		mode: CryptoJS.mode.CBC,
		padding: CryptoJS.pad.Pkcs7
	});


	var decryptedStr = decrypt.toString(CryptoJS.enc.Utf8);


	return decryptedStr.toString();
}