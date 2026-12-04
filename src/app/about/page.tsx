import shared from '../../styles/shared.module.css'
import styles from './AboutPage.module.css'

export default function AboutPage() {
  const creditsUrl = (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/demo/CREDITS.md'

  return (
    <main className={shared.page}>
      <article className={styles.article}>
        <section>
          <h1>درباره ما</h1>
          <p>فیلم‌چک یک ردیاب فیلم و سریال است: تقویم انتشار، جستجوی کاتالوگ و ثبت تاریخچهٔ تماشا. این نسخه یک دموی کاملاً مرورگری با داده‌های نمونه است و به بک‌اند متصل نیست.</p>
        </section>
        <section id="contact">
          <h2>تماس با ما</h2>
          <p>فرم تماس یا ایمیل رسمی فعلاً در دسترس نیست. پیشنهادها و گزارش خطا را از طریق <a href="https://t.me/iialireza">تلگرام</a> بفرستید.</p>
        </section>
        <section>
          <h2>قوانین و مقررات</h2>
          <p>کاربران موظف به رعایت قوانین و عدم سوءاستفاده از امکانات سرویس هستند. هرگونه استفادهٔ غیرقانونی منجر به مسدودسازی حساب خواهد شد.</p>
        </section>
        <section>
          <h2>DMCA</h2>
          <p>اگر معتقدید محتوایی حقوق کپی‌رایت شما را نقض می‌کند، از طریق بخش تماس درخواست حذف را با نام، نشانی، لینک محتوا و اثبات مالکیت ارسال کنید.</p>
        </section>
        <section id="credits">
          <h2>حقوق و منابع</h2>
          <p>پوسترها و اطلاعات کاتالوگ دمو از ویکی‌مدیا کامنز گرفته شده‌اند و هر تصویر مجوز خود را دارد. <a href={creditsUrl}>فهرست کامل منابع و مجوزها</a>. در اتصال به کاتالوگ واقعی از TMDB استفاده می‌شود؛ این محصول توسط TMDB تأیید یا پشتیبانی نشده است.</p>
        </section>
      </article>
    </main>
  )
}
