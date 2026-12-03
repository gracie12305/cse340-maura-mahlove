import bcrypt from 'bcrypt';

const generateHash = async () => {
    const password = 'cse340!';
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    console.log(passwordHash);
};

generateHash();