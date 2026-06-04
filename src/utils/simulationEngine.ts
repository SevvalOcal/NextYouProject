import type { HabitAssessment, FutureSimulation, Recommendation } from '../types';

export function calculateSimulation(assessment: HabitAssessment): FutureSimulation {
  const { sleepHours, studyHours, exerciseDuration, socialMediaUsage } = assessment;

  // 1. Calculate individual habit scores (0 to 100)
  
  // Sleep Score (Optimal: 7-9 hours)
  let sleepScore = 0;
  if (sleepHours >= 7 && sleepHours <= 9) {
    sleepScore = 100;
  } else if (sleepHours < 7) {
    // Linear penalty down to 0 at 3 hours
    sleepScore = Math.max(0, Math.round(((sleepHours - 3) / 4) * 100));
  } else {
    // Linear penalty down to 50 at 14 hours
    sleepScore = Math.max(50, Math.round(100 - ((sleepHours - 9) / 5) * 50));
  }

  // Study/Work Score (Optimal: 5-8 hours)
  let studyScore = 0;
  if (studyHours >= 5 && studyHours <= 8) {
    studyScore = 100;
  } else if (studyHours < 5) {
    studyScore = Math.max(0, Math.round((studyHours / 5) * 100));
  } else {
    // Burnout zone above 8 hours
    studyScore = Math.max(40, Math.round(100 - ((studyHours - 8) / 8) * 60));
  }

  // Exercise Score (Optimal: 30-60 mins, caps at 100, linear below 30)
  let exerciseScore = 0;
  if (exerciseDuration >= 30) {
    exerciseScore = Math.min(100, Math.round(70 + ((exerciseDuration - 30) / 30) * 30));
  } else {
    exerciseScore = Math.round((exerciseDuration / 30) * 70);
  }

  // Social Media Score (Optimal: <= 60 mins, penalizes heavily above 60)
  let socialMediaScore = 0;
  if (socialMediaUsage <= 60) {
    socialMediaScore = 100;
  } else if (socialMediaUsage <= 180) {
    socialMediaScore = Math.round(100 - ((socialMediaUsage - 60) / 120) * 50); // falls to 50
  } else {
    socialMediaScore = Math.max(10, Math.round(50 - ((socialMediaUsage - 180) / 300) * 40)); // falls to 10 at 480 mins
  }

  // 2. Calculate Future Score (weighted sum: 25% each)
  const score = Math.round(
    (sleepScore * 0.25) +
    (studyScore * 0.25) +
    (exerciseScore * 0.25) +
    (socialMediaScore * 0.25)
  );

  // 3. Determine Level
  let level: 'Beginner' | 'Focused' | 'Disciplined' | 'Elite' = 'Beginner';
  if (score >= 85) level = 'Elite';
  else if (score >= 70) level = 'Disciplined';
  else if (score >= 50) level = 'Focused';

  // 4. Calculate Sub-Scores (0 to 100)
  const energyScore = Math.round((sleepScore * 0.6) + (exerciseScore * 0.4));
  const disciplineScore = Math.round(
    (studyScore * 0.35) + 
    (exerciseScore * 0.3) + 
    (socialMediaScore * 0.2) + 
    (sleepScore * 0.15)
  );
  const mentalBalanceScore = Math.round(
    (sleepScore * 0.35) + 
    (socialMediaScore * 0.45) + 
    (exerciseScore * 0.2)
  );
  
  // Overworking boosts career score slightly but burnout cuts it if extreme
  let careerGrowthScore = 0;
  if (studyHours > 8) {
    careerGrowthScore = Math.round((studyScore * 0.8) + (disciplineScore * 0.2) + 5);
  } else {
    careerGrowthScore = Math.round((studyScore * 0.7) + (disciplineScore * 0.3));
  }
  careerGrowthScore = Math.min(100, Math.max(0, careerGrowthScore));

  // 5. Generate recommendations
  const recommendations: Recommendation[] = [];

  // Sleep recommendations
  if (sleepHours < 7) {
    recommendations.push({
      habit: 'Sleep Duration',
      direction: 'increase',
      amount: `${7 - sleepHours} - ${8 - sleepHours} hours`,
      why: 'Sleep regulates cortisol (stress hormone) levels and enables muscle recovery. Under 7 hours impairs focus, memory consolidation, and reduces daily emotional resilience.',
      impact: `+${Math.round((100 - sleepScore) * 0.25)} Future Score points`
    });
  } else if (sleepHours > 9) {
    recommendations.push({
      habit: 'Sleep Duration',
      direction: 'decrease',
      amount: `${sleepHours - 8} hours`,
      why: 'Sleeping over 9 hours is linked to high sleep inertia and sluggishness. Optimizing your sleep window to 7.5-8 hours synchronizes your circadian rhythm.',
      impact: `+${Math.round((100 - sleepScore) * 0.25)} Future Score points`
    });
  } else {
    recommendations.push({
      habit: 'Sleep Duration',
      direction: 'maintain',
      amount: 'Current schedule',
      why: 'Your sleep timing of 7-9 hours is excellent. It supports maximum cognitive clarity and neuroplasticity.',
      impact: 'Stabilizes overall energy baseline.'
    });
  }

  // Study/Work recommendations
  if (studyHours < 5) {
    recommendations.push({
      habit: 'Study & Development',
      direction: 'increase',
      amount: '1.5 - 3 hours',
      why: 'Consistent skill acquisition and mental focus build cognitive reserve and open professional opportunities. Aim for deep-work intervals free of distraction.',
      impact: `+${Math.round((100 - studyScore) * 0.25)} Future Score points`
    });
  } else if (studyHours > 10) {
    recommendations.push({
      habit: 'Study & Development',
      direction: 'decrease',
      amount: '1 - 2 hours (or schedule breaks)',
      why: 'Working over 10 hours daily yields diminishing returns and accelerates burnout, reducing career longevity. Introduce a hard boundary to stop working in the evening.',
      impact: `+${Math.round((100 - studyScore) * 0.25)} Future Score points`
    });
  } else {
    recommendations.push({
      habit: 'Study & Development',
      direction: 'maintain',
      amount: 'Current schedule',
      why: 'You have a healthy, sustainable work-study pattern that supports productivity without compromising well-being.',
      impact: 'Maintains career growth trajectory.'
    });
  }

  // Exercise recommendations
  if (exerciseDuration < 30) {
    recommendations.push({
      habit: 'Physical Exercise',
      direction: 'increase',
      amount: `${30 - exerciseDuration} - ${45 - exerciseDuration} minutes`,
      why: 'Daily moderate exercise triggers BDNF (brain-derived neurotrophic factor) release, enhancing learning, reducing feelings of anxiety, and boosting physical lifespan.',
      impact: `+${Math.round((100 - exerciseScore) * 0.25)} Future Score points`
    });
  } else {
    recommendations.push({
      habit: 'Physical Exercise',
      direction: 'maintain',
      amount: 'Current schedule',
      why: 'Superb! Exercising 30+ minutes daily improves cardiovascular stamina, mental alertness, and metabolic health.',
      impact: 'Maintains optimal energy and focus scores.'
    });
  }

  // Social Media recommendations
  if (socialMediaUsage > 60) {
    const excess = socialMediaUsage - 60;
    recommendations.push({
      habit: 'Social Media Screen Time',
      direction: 'decrease',
      amount: `${excess} minutes`,
      why: 'Endless algorithmic scrolling over-stimulates dopamine pathways, degrading your attention span, increasing anxiety, and stealing hours of productive work.',
      impact: `+${Math.round((100 - socialMediaScore) * 0.25)} Future Score points`
    });
  } else {
    recommendations.push({
      habit: 'Social Media Screen Time',
      direction: 'maintain',
      amount: 'Current limit',
      why: 'Restricting social media to under 60 minutes preserves cognitive control, protects mental hygiene, and keeps attention focused on meaningful life goals.',
      impact: 'Protects mental balance from algorithmic fatigue.'
    });
  }

  return {
    score,
    level,
    energyScore,
    disciplineScore,
    mentalBalanceScore,
    careerGrowthScore,
    recommendations
  };
}
