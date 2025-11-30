import CryptoJS from 'crypto-js';
import { HashAlgorithm } from '../types';

export const computeHash = (content: string, algorithm: HashAlgorithm): string => {
  let output: CryptoJS.lib.WordArray;

  switch (algorithm) {
    case HashAlgorithm.MD5:
      output = CryptoJS.MD5(content);
      break;
    case HashAlgorithm.SHA1:
      output = CryptoJS.SHA1(content);
      break;
    case HashAlgorithm.SHA256:
      output = CryptoJS.SHA256(content);
      break;
    case HashAlgorithm.SHA512:
      output = CryptoJS.SHA512(content);
      break;
    case HashAlgorithm.RIPEMD160:
      output = CryptoJS.RIPEMD160(content);
      break;
    default:
      throw new Error(`Unsupported algorithm: ${algorithm}`);
  }

  return output.toString(CryptoJS.enc.Hex);
};

// For files, we read them as ArrayBuffers and convert to WordArray for crypto-js
// Note: This is suitable for small to medium files. Large files > 100MB might hang the UI 
// without web workers, but simplified here for the scope.
export const computeFileHash = async (file: File, algorithm: HashAlgorithm): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const arrayBuffer = event.target?.result;
      if (!arrayBuffer || !(arrayBuffer instanceof ArrayBuffer)) {
        reject(new Error("Failed to read file"));
        return;
      }

      const wordArray = CryptoJS.lib.WordArray.create(arrayBuffer);
      let output: CryptoJS.lib.WordArray;

      switch (algorithm) {
        case HashAlgorithm.MD5:
          output = CryptoJS.MD5(wordArray);
          break;
        case HashAlgorithm.SHA1:
          output = CryptoJS.SHA1(wordArray);
          break;
        case HashAlgorithm.SHA256:
          output = CryptoJS.SHA256(wordArray);
          break;
        case HashAlgorithm.SHA512:
          output = CryptoJS.SHA512(wordArray);
          break;
        case HashAlgorithm.RIPEMD160:
          output = CryptoJS.RIPEMD160(wordArray);
          break;
        default:
          reject(new Error(`Unsupported algorithm: ${algorithm}`));
          return;
      }
      resolve(output.toString(CryptoJS.enc.Hex));
    };

    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
};