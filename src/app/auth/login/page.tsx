'use client';

import styles from './LoginPage.module.scss';
import Button from '@/components/Button/Button';
import Input from '@/components/Input/Input';
import { UserData, UserResponse } from '@/interfaces/interfaces';
import { AuthContext } from '@/utils/AuthProvider';
import { useRouter } from 'next/navigation';
import { useState, useContext } from 'react';
import * as yup from 'yup';

const schema = yup.object({
    phone: yup
        .string()
        .required('شماره تلفن الزامی است')
        .matches(/^09\d{9}$/, 'شماره تلفن معتبر نیست'),
    password: yup.string().required('رمز عبور الزامی است'),
});

export default function LoginPage() {
    const { setUser } = useContext(AuthContext);
    const router = useRouter();
    const [form, setForm] = useState({ phone: '', password: '' });
    const [errors, setErrors] = useState<{ phone?: string; password?: string }>({});
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setErrors({});

        try {
            await schema.validate(form, { abortEarly: false });
            const response = await fetch('https://randomuser.me/api/?results=1&nat=us');
            const data: UserResponse = await response.json();
            const userData = data.results[0] as UserData;

            localStorage.setItem("user", JSON.stringify(userData));
            setUser(userData);
            router.push('/dashboard')    
        } catch (err) {
            if (err instanceof yup.ValidationError) {
                const newErrors: { phone?: string; password?: string } = {};
                err.inner.forEach((e) => {
                    if (e.path) {
                        newErrors[e.path as 'phone' | 'password'] = e.message;
                    }
                });
                setErrors(newErrors);
            } else {
                alert('مشکل در ورود لطفا دوباره تلاش کنید.');
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className={styles.loginCard}>
            <h2>ورود به حساب کاربری</h2>
            <form onSubmit={handleSubmit}>
                <Input
                    label="شماره موبایل"
                    placeholder="مثلاً 09121234567"
                    value={form.phone}
                    onChange={handleChange}
                    error={errors.phone}
                    name="phone"
                />

                <Input
                    label="رمز عبور"
                    placeholder="رمز عبور"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    error={errors.password}
                    name="password"
                />

                <Button type="submit" disabled={submitting}>
                    {submitting ? 'در حال ورود...' : 'ورود'}
                </Button>
            </form>
        </div>
    );
}
