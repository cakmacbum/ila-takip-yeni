import { useState, useEffect } from 'react';
import { Medication, MedLog } from './types';
import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';

const MEDS_KEY = 'medtrack_medications';
const LOGS_KEY = 'medtrack_logs';

export function useMedStore() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [logs, setLogs] = useState<MedLog[]>([]);

  // Load initial data
  useEffect(() => {
    const storedMeds = localStorage.getItem(MEDS_KEY);
    const storedLogs = localStorage.getItem(LOGS_KEY);
    
    if (storedMeds) setMedications(JSON.parse(storedMeds));
    if (storedLogs) setLogs(JSON.parse(storedLogs));
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(MEDS_KEY, JSON.stringify(medications));
  }, [medications]);

  useEffect(() => {
    localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
  }, [logs]);

  // Generate logs for today if they don't exist
  useEffect(() => {
    if (medications.length === 0) return;

    const todayStr = format(new Date(), 'yyyy-MM-dd');
    let newLogsAdded = false;
    const currentLogs = [...logs];

    medications.forEach(med => {
      // Sadece aktif ilaçlar için bugün görev üretilir.
      if (!med.isActive) return;
      
      med.times.forEach(time => {
        // Check if log exists for this med + date + time
        const exists = currentLogs.find(
          l => l.medicationId === med.id && l.date === todayStr && l.time === time
        );
        
        if (!exists) {
          currentLogs.push({
            id: uuidv4(),
            medicationId: med.id,
            date: todayStr,
            time,
            status: 'pending'
          });
          newLogsAdded = true;
        }
      });
    });

    if (newLogsAdded) {
      setLogs(currentLogs);
    }
  }, [medications, logs]);

  const addMedication = (med: Omit<Medication, 'id' | 'isActive'>) => {
    const newMed: Medication = {
      ...med,
      id: uuidv4(),
      isActive: true,
    };
    setMedications([...medications, newMed]);
  };

  const archiveMedication = (medId: string) => {
    // İlacı arşivle: Geçmiş kayıtlar silinmez, fakat yarına yeni görev üretmez.
    setMedications(currentMeds => 
      currentMeds.map(m => m.id === medId ? { ...m, isActive: false } : m)
    );
  };

  const markLog = (logId: string, status: 'taken' | 'missed') => {
    setLogs(currentLogs => 
      currentLogs.map(log => {
        if (log.id === logId) {
          // If marking as taken, handle stock
          if (status === 'taken' && log.status !== 'taken') {
            const med = medications.find(m => m.id === log.medicationId);
            if (med && typeof med.stock === 'number' && med.stock > 0) {
              setMedications(currentMeds => 
                currentMeds.map(m => m.id === med.id ? { ...m, stock: m.stock! - 1 } : m)
              );
            }
          }
          return {
            ...log,
            status,
            takenAt: status === 'taken' ? new Date().toISOString() : undefined
          };
        }
        return log;
      })
    );
  };

  return {
    medications,
    logs,
    addMedication,
    archiveMedication,
    markLog
  };
}
