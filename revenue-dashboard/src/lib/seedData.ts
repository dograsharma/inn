import { collection, addDoc, getDocs, writeBatch, doc } from 'firebase/firestore';
import { db } from './firebase';
import { sampleRevenueData, regionData, monthlyData, quarterlyComparison } from '@/data/sampleData';

export async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    // Check if data already exists
    const revenueSnapshot = await getDocs(collection(db, 'revenue'));
    if (!revenueSnapshot.empty) {
      console.log('Database already seeded. Skipping...');
      return;
    }

    const batch = writeBatch(db);

    // Seed revenue data
    console.log('Seeding revenue data...');
    const revenueCollectionRef = collection(db, 'revenue');
    for (const revenue of sampleRevenueData) {
      const docRef = doc(revenueCollectionRef);
      batch.set(docRef, {
        ...revenue,
        date: revenue.date,
        createdAt: new Date()
      });
    }

    // Seed region data
    console.log('Seeding region data...');
    const regionCollectionRef = collection(db, 'regions');
    for (const region of regionData) {
      const docRef = doc(regionCollectionRef);
      batch.set(docRef, {
        ...region,
        updatedAt: new Date()
      });
    }

    // Seed monthly data
    console.log('Seeding monthly data...');
    const monthlyCollectionRef = collection(db, 'monthly_metrics');
    for (const month of monthlyData) {
      const docRef = doc(monthlyCollectionRef);
      batch.set(docRef, {
        ...month,
        createdAt: new Date()
      });
    }

    // Seed quarterly data
    console.log('Seeding quarterly data...');
    const quarterlyCollectionRef = collection(db, 'quarterly_metrics');
    for (const quarter of quarterlyComparison) {
      const docRef = doc(quarterlyCollectionRef);
      batch.set(docRef, {
        ...quarter,
        createdAt: new Date()
      });
    }

    // Add system metadata
    const metadataRef = doc(db, 'system', 'metadata');
    batch.set(metadataRef, {
      lastUpdated: new Date(),
      version: '1.0.0',
      totalRevenue: 156000000,
      dataPoints: sampleRevenueData.length,
      regions: regionData.length
    });

    await batch.commit();
    console.log('Database seeding completed successfully!');

  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

export async function getRevenueData() {
  try {
    const snapshot = await getDocs(collection(db, 'revenue'));
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching revenue data:', error);
    return [];
  }
}

export async function getRegionData() {
  try {
    const snapshot = await getDocs(collection(db, 'regions'));
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching region data:', error);
    return [];
  }
}

export async function addQuery(query: string, response: { confidence?: number }, userId?: string) {
  try {
    await addDoc(collection(db, 'queries'), {
      query,
      response: JSON.stringify(response),
      userId: userId || 'anonymous',
      timestamp: new Date(),
      confidence: response.confidence || 0
    });
  } catch (error) {
    console.error('Error logging query:', error);
  }
}

export async function getAnalytics() {
  try {
    const queriesSnapshot = await getDocs(collection(db, 'queries'));
    const queries = queriesSnapshot.docs.map(doc => doc.data());
    
    return {
      totalQueries: queries.length,
      averageConfidence: queries.reduce((sum, q) => sum + (q.confidence || 0), 0) / queries.length,
      mostCommonQueries: queries.slice(0, 5),
      lastQuery: queries[queries.length - 1]
    };
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return null;
  }
}