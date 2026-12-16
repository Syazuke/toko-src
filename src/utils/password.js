import bcrypt from "bcryptjs";

const BCRYPT_PREFIX_REGEX = /^\$2[aby]\$\d{2}\$/;

export const sudahTerhash = (teks) =>
  BCRYPT_PREFIX_REGEX.test(String(teks ?? ""));

export async function hashPassword(plainPassword) {
  return await bcrypt.hash(String(plainPassword), 10);
}

export async function cocokPassword(plainPassword, hash) {
  return sudahTerhash(hash)
    ? await bcrypt.compare(String(plainPassword), hash)
    : false;
}
