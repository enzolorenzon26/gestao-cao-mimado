import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'banhotosa.db.v3';

const defaultDB = {
  clients: [],
  pets: [],
  services: [
    { id: 's1', name: 'Banho Simples', duration: 40, price: 50 },
    { id: 's2', name: 'Tosa Básica', duration: 60, price: 80 }
  ],
  appointments: [],
  payments: [],
  packages: [],
  finance: []
};

function readDB(){
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaultDB;
  } catch (e){ return defaultDB; }
}
function writeDB(db){ localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); }
function uid(p='id'){ return p + '_' + Math.random().toString(36).slice(2,9); }

export default function App(){
  const [db, setDB] = useState(defaultDB);
  const [view, setView] = useState("dashboard");

  useEffect(()=>{ setDB(readDB()); }, []);
  function updateDB(newDB){
    writeDB(newDB);
    setDB(newDB);
  }

  // ================= CLIENTES & PETS =====================
  function addClientWithPet(name, phone, petName, breed, notes){
    const newClient = { id: uid('cli'), name, phone };
    const newPet = { id: uid('pet'), clientId: newClient.id, name: petName, breed, notes };
    updateDB({
      ...db,
      clients: [...db.clients, newClient],
      pets: [...db.pets, newPet]
    });
  }
  function addClient(name, phone){
    updateDB({ ...db, clients: [...db.clients, { id: uid('cli'), name, phone }] });
  }
  function updateClient(id, newData){
    updateDB({
      ...db,
      clients: db.clients.map(c => c.id === id ? { ...c, ...newData } : c)
    });
  }
  function removeClient(id){
    updateDB({
      ...db,
      clients: db.clients.filter(c=>c.id!==id),
      pets: db.pets.filter(p=>p.clientId!==id)
    });
  }
  function addPet(clientId, name, breed, notes){
    updateDB({
      ...db,
      pets: [...db.pets, { id: uid('pet'), clientId, name, breed, notes }]
    });
  }
  function updatePet(id, newData){
    updateDB({
      ...db,
      pets: db.pets.map(p => p.id === id ? { ...p, ...newData } : p)
    });
  }
  function removePet(id){
    updateDB({ ...db, pets: db.pets.filter(p => p.id !== id) });
  }

  // =========== AGENDAMENTOS ============
  function scheduleAppointment(petId, serviceId, date){
    updateDB({
      ...db,
      appointments: [
        ...db.appointments,
        {
          id: uid('ag'),
          petId,
          serviceId,
          date,
          status: "agendado"
        }
      ]
    });
  }
  function updateAppointment(id, newData){
    updateDB({
      ...db,
      appointments: db.appointments.map(a => a.id === id ? { ...a, ...newData } : a)
    });
  }
  function removeAppointment(id){
    updateDB({
      ...db,
      appointments: db.appointments.filter(a => a.id !== id)
    });
  }

  // ================= PACOTES ================
  function createPackage(name, totalBaths, price){
    updateDB({
      ...db,
      packages: [...db.packages, {
        id: uid('pkg'),
        name, totalBaths, remaining: totalBaths, price
      }]
    });
  }
  function assignPackageToPet(packageId, petId){
    const link = {
      id: uid('pkguse'),
      packageId,
      petId,
      remaining: db.packages.find(p => p.id === packageId).totalBaths
    };
    updateDB({ ...db, packages: [...db.packages, link] });
  }

  function recordPayment(petId, amount, method){
    updateDB({
      ...db,
      payments: [
        ...db.payments,
        { id: uid('pay'), petId, amount, method, date: new Date().toISOString() }
      ],
      finance: [
        ...db.finance,
        { id: uid('fin'), type: 'entrada', amount, desc:`Pgto pet ${petId}`, date:new Date().toISOString() }
      ]
    });
  }

  function resetAll(){
    updateDB(defaultDB);
  }

  return (
    <div>
      <h1>Gestão Cão Mimado</h1>
      <p>App React pronto para PWA</p>
    </div>
  );
}
