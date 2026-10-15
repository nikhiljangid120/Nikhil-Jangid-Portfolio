import { MotionConfig } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
export default function Layout({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user"><div className="relative min-h-screen flex flex-col overflow-x-clip"><a href="#main-content" className="skip-link">Skip to content</a><Navbar /><main id="main-content" className="relative flex-grow">{children}</main><Footer /></div></MotionConfig>;
}
