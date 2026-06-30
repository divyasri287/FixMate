import React, { useEffect, useState } from 'react';
import SplashScreen from '../features/auth/splash';
import OnboardingScreen from '../features/auth/onboarding';
import LoginScreen from '../features/auth/login';
import SignupScreen from '../features/auth/signup';
import ForgotPasswordScreen from '../features/auth/forgot-password';
import OtpScreen from '../features/auth/otp';

type Stage = 'Splash' | 'Onboarding' | 'Login' | 'Signup' | 'ForgotPassword' | 'Otp';

function AuthNavigator() {
  const [stage, setStage] = useState<Stage>('Splash');

  useEffect(() => {
    if (stage === 'Splash') {
      const timer = setTimeout(() => setStage('Onboarding'), 1400);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  if (stage === 'Splash') {
    return <SplashScreen onFinish={() => setStage('Onboarding')} />;
  }

  if (stage === 'Onboarding') {
    return <OnboardingScreen onFinish={() => setStage('Login')} onSkip={() => setStage('Login')} />;
  }

  if (stage === 'Login') {
    return (
      <LoginScreen
        onSignUpPress={() => setStage('Signup')}
        onForgotPasswordPress={() => setStage('ForgotPassword')}
        onGuestPress={() => setStage('Login')}
      />
    );
  }

  if (stage === 'Signup') {
    return <SignupScreen onBack={() => setStage('Login')} />;
  }

  if (stage === 'ForgotPassword') {
    return <ForgotPasswordScreen onBack={() => setStage('Login')} onOtpSent={() => setStage('Otp')} />;
  }

  if (stage === 'Otp') {
    return <OtpScreen onBack={() => setStage('Login')} />;
  }

  return null;
}

export default AuthNavigator;
