import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import type { Meal } from '../types';
import { 
  Plus, 
  Trash2, 
  Scale, 
  Activity, 
  Apple, 
  CloudLightning,
  Sparkles
} from 'lucide-react';

export const HealthPage: React.FC = () => {
  const { healthData, saveHealthData } = useApp();
  
  // Sliders Local State
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(70);
  
  // Calorie diary state
  const [mealName, setMealName] = useState('');
  const [mealCalories, setMealCalories] = useState('');
  const [meals, setMeals] = useState<Meal[]>([]);
  const [syncing, setSyncing] = useState(false);

  // Sync state from context on load
  useEffect(() => {
    if (healthData) {
      setHeight(healthData.height);
      setWeight(healthData.weight);
      setMeals(healthData.meals || []);
    }
  }, [healthData]);

  // Calculate live BMI
  const bmi = Number((weight / ((height / 100) ** 2)).toFixed(2));
  
  let bmiStatus: 'Underweight' | 'Normal' | 'Overweight' | 'Obese' | '' = '';
  if (bmi < 18.5) bmiStatus = 'Underweight';
  else if (bmi < 25) bmiStatus = 'Normal';
  else if (bmi < 30) bmiStatus = 'Overweight';
  else bmiStatus = 'Obese';

  // Dynamic recommendations based on BMI status
  const getBmiAdvice = (status: string) => {
    switch (status) {
      case 'Underweight':
        return {
          title: 'Zayıf (Underweight)',
          color: 'var(--warning)',
          desc: 'Vücut kitle indeksiniz standartların altında kalmaktadır.',
          bullets: [
            'Clean Bulk: Sağlıklı protein kaynakları (tavuk, hindi, balık) ve kompleks karbonhidratları (yulaf, esmer pirinç, tatlı patates) artırın.',
            'Sağlıklı Yağlar: Kuruyemiş, fıstık ezmesi, zeytinyağı ve avokado gibi faydalı yağları diyetinize ekleyin.',
            'Kuvvet Antrenmanı: Kas kütlesi kazanmak ve kemik yoğunluğunu artırmak için haftada 3-4 kez ağırlık çalışın.',
            'Öğün Sıklığı: Günde en az 3 ana öğün ve 2 besleyici ara öğün yapmaya özen gösterin.'
          ]
        };
      case 'Normal':
        return {
          title: 'Normal (Healthy)',
          color: 'var(--success)',
          desc: 'Harika! Vücut kitle indeksiniz tam olarak ideal aralıktadır.',
          bullets: [
            'Stabiliteyi Koruyun: Mevcut kalori alımınızı ve makro dengenizi sürdürün.',
            'Mikro Besin Odaklılık: Vitamin ve mineraller için taze mevsim sebzeleri ile lifli meyvelere ağırlık verin.',
            'Kardiyovasküler Performans: Kalp sağlığınızı korumak için haftada 150 dakika orta yoğunlukta kardiyo egzersizi yapın.',
            'Yeterli Hidrasyon: Gün boyunca vücut ağırlığınıza uygun miktarda (ortalama 2.5-3 litre) temiz su tüketin.'
          ]
        };
      case 'Overweight':
        return {
          title: 'Kilolu (Overweight)',
          color: 'var(--warning)',
          desc: 'Vücut kitle indeksiniz standart ideal aralığın hafif üzerindedir.',
          bullets: [
            'Hafif Kalori Açığı: Günlük harcadığınız enerjiden 300-500 kcal daha az besin tüketin.',
            'Porsiyon Kontrolü: Rafine şeker ve hızlı tüketim karbonhidratlarını (beyaz ekmek, unlu mamüller) diyetinizden çıkarın.',
            'Dayanıklılık & Ağırlık: Yağ yakımını hızlandırmak ve kas kaybını önlemek için kardiyo ile direnç antrenmanlarını birleştirin.',
            'Yeşil Çay & Lif: Metabolizma hızını desteklemek için yeşil çay tüketin ve lif oranı yüksek lifli gıdalarla tokluk sürenizi uzatın.'
          ]
        };
      case 'Obese':
        return {
          title: 'Obez (Obese)',
          color: 'var(--danger)',
          desc: 'Vücut kitle indeksiniz yüksek risk seviyesinde bulunmaktadır.',
          bullets: [
            'Yapılandırılmış Kalori Açığı: Günlük diyetinizi yüksek proteinli ve düşük glisemik indeksli gıdalardan oluşturun.',
            'Aktif Kardiyo: Eklemlerinizi zorlamayacak düşük tempolu kardiyo aktivitelerini (örneğin tempolu yürüyüş, yüzme) günlük rutine ekleyin.',
            'Glisemik İndeks Kontrolü: İşlenmiş hazır gıdalar, tatlandırıcılar ve gazlı içecekleri tamamen hayatınızdan çıkarın.',
            'Tıbbi Danışmanlık: Diyetisyen ve hekim kontrollerini aksatmadan hormon ve insülin seviyelerinizi takip ettirin.'
          ]
        };
      default:
        return { title: '', color: 'white', desc: '', bullets: [] };
    }
  };

  const advice = getBmiAdvice(bmiStatus);

  // Trigger auto-save context wrapper
  const triggerAutoSave = (newHeight: number, newWeight: number, updatedMeals: Meal[]) => {
    setSyncing(true);
    saveHealthData(newHeight, newWeight, updatedMeals);
    setTimeout(() => {
      setSyncing(false);
    }, 800);
  };

  // Add meal handler
  const handleAddMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName.trim() || !mealCalories) return;

    const newMeal: Meal = {
      id: Math.random().toString(),
      name: mealName,
      calories: Number(mealCalories)
    };

    const updatedMeals = [...meals, newMeal];
    setMeals(updatedMeals);
    setMealName('');
    setMealCalories('');

    triggerAutoSave(height, weight, updatedMeals);
  };

  // Remove meal handler
  const handleRemoveMeal = (id: string) => {
    const updatedMeals = meals.filter(m => m.id !== id);
    setMeals(updatedMeals);
    triggerAutoSave(height, weight, updatedMeals);
  };

  // Calorie calculations
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const targetCalorie = 2000;
  const calPercent = Math.min(100, Math.round((totalCalories / targetCalorie) * 100));

  // Determine calorie alert state
  const getCalStatus = () => {
    if (totalCalories === 0) return { text: 'No logs yet', color: 'var(--text-muted)' };
    if (totalCalories < 1600) return { text: 'Calorie Deficit Active', color: 'var(--secondary)' };
    if (totalCalories <= 2200) return { text: 'Balanced Intake', color: 'var(--success)' };
    return { text: 'Calorie Surplus Warning', color: 'var(--warning)' };
  };

  return (
    <div>
      {/* Page Header */}
      <div className="dashboard-header">
        <div className="header-title-desc">
          <h1>Health & Nutrition</h1>
          <p>Optimize body mass composition metrics and analyze calorie consumption trackers.</p>
        </div>

        {/* Syncing status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {syncing ? (
            <>
              <CloudLightning size={14} className="float-animation" style={{ color: 'var(--warning)' }} />
              <span>Saving to Cloud Database...</span>
            </>
          ) : (
            <>
              <Sparkles size={14} style={{ color: 'var(--success)' }} />
              <span>Synced with Firebase</span>
            </>
          )}
        </div>
      </div>

      <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* BMI Card */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Scale style={{ color: 'var(--primary)' }} />
            <span>Body Mass Index (BMI / VKİ)</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Height Slider */}
            <div className="slider-container">
              <div className="flex-between">
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Height (Boy)</span>
                <span className="input-label-value">{height} cm</span>
              </div>
              <input
                type="range"
                min="100"
                max="220"
                step="1"
                className="custom-slider"
                value={height}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setHeight(val);
                  triggerAutoSave(val, weight, meals);
                }}
              />
              <div className="flex-between" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>100 cm</span>
                <span>175 cm</span>
                <span>220 cm</span>
              </div>
            </div>

            {/* Weight Slider */}
            <div className="slider-container">
              <div className="flex-between">
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Weight (Kilo)</span>
                <span className="input-label-value">{weight} kg</span>
              </div>
              <input
                type="range"
                min="30"
                max="180"
                step="1"
                className="custom-slider"
                value={weight}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setWeight(val);
                  triggerAutoSave(height, val, meals);
                }}
              />
              <div className="flex-between" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>30 kg</span>
                <span>75 kg</span>
                <span>180 kg</span>
              </div>
            </div>

            {/* BMI Score Output Panel */}
            <div className="glass-panel" style={{
              padding: '1.5rem',
              background: 'rgba(255, 255, 255, 0.02)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              gap: '1rem',
              border: '1px solid var(--panel-border)',
              borderRadius: '12px'
            }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Your Index (VKİ)</span>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: advice.color }}>{bmi}</h2>
              </div>
              
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Status Class</span>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: advice.color }}>{bmiStatus}</div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px', maxWidth: '180px', lineHeight: 1.3 }}>
                  {advice.desc}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Calorie Progress Summary */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Activity style={{ color: 'var(--secondary)' }} />
            <span>Calorie Consumption</span>
          </h3>

          <div>
            <div className="flex-between mb-2">
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Daily Target:</span>
              <span style={{ fontWeight: 700 }}>2000 kcal</span>
            </div>
            
            <div className="flex-between mb-1" style={{ alignItems: 'baseline' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>{totalCalories} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>kcal</span></h2>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: getCalStatus().color }}>
                {getCalStatus().text}
              </span>
            </div>

            <div style={{ width: '100%', height: '10px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '5px', overflow: 'hidden', marginBottom: '1.5rem' }}>
              <div style={{
                width: `${calPercent}%`,
                height: '100%',
                background: totalCalories > targetCalorie ? 'var(--warning)' : 'linear-gradient(90deg, var(--secondary) 0%, var(--success) 100%)',
                borderRadius: '5px',
                transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }} />
            </div>

            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '1rem', borderRadius: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Food logging syncs directly to Firestore to keep your weekly reports updated. Balance nutrition parameters with exercise outputs to maintain health score ranges.
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Advice & Calorie Food Logging list */}
      <div className="grid-2" style={{ gridTemplateColumns: '1.2fr 1.8fr', gap: '2rem', marginTop: '2.5rem', alignItems: 'flex-start' }}>
        
        {/* Advice Panel */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1rem', color: advice.color }}>Health Recommendations</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem', lineHeight: 1.4 }}>
            Tailored physiological guidelines according to your Body Mass Index ({bmi}):
          </p>

          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            {advice.bullets.map((b, idx) => (
              <li key={idx}>{b}</li>
            ))}
          </ul>
        </div>

        {/* Calorie Logger list card */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Apple style={{ color: 'var(--accent)' }} />
            <span>Food Diary Logs</span>
          </h3>

          {/* Add Food form */}
          <form onSubmit={handleAddMeal} style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 2, minWidth: '150px' }}>
              <input
                type="text"
                required
                placeholder="Food name (e.g. Oatmeal)"
                className="glass-input"
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
              />
            </div>
            
            <div style={{ flex: 1, minWidth: '100px' }}>
              <input
                type="number"
                required
                placeholder="Calories"
                className="glass-input"
                value={mealCalories}
                onChange={(e) => setMealCalories(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ padding: '0 1.25rem' }}>
              <Plus size={18} />
              <span>Add</span>
            </button>
          </form>

          {/* Foods list grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '300px', overflowY: 'auto', paddingRight: '4px' }}>
            {meals.length === 0 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0', fontSize: '0.9rem' }}>
                No food logged today. Keep a track of meals!
              </div>
            ) : (
              meals.map((meal) => (
                <div key={meal.id} className="glass-panel" style={{
                  padding: '0.75rem 1.25rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.01)',
                  borderColor: 'var(--panel-border)'
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{meal.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Nutrition profile</div>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <span style={{ fontWeight: 700, color: 'var(--accent)', fontSize: '0.95rem' }}>{meal.calories} kcal</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveMeal(meal.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--danger)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '4px',
                        borderRadius: '4px',
                        transition: 'background 0.2s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(244,63,94,0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
