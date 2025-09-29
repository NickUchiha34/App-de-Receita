import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strInstructions: string;
  [key: string]: any; // permite acessar strIngredientX dinamicamente
}

export default function App() {
  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchMeal = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
      const data = await response.json();
      setMeal(data.meals[0]);
    } catch (error) {
      console.error('Erro ao buscar a receita:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeal();
  }, []);

  const getIngredients = (mealData: Meal): string[] => {
    const ingredients: string[] = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = mealData[`strIngredient${i}`];
      const measure = mealData[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure} ${ingredient}`);
      }
    }
    return ingredients;
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Receita Aleatória</Text>

      {loading && <ActivityIndicator size="large" color="#f57c00" />}

      {!loading && meal && (
        <>
          <Text style={styles.mealName}>{meal.strMeal}</Text>
          <Image source={{ uri: meal.strMealThumb }} style={styles.image} />

          <Text style={styles.sectionTitle}>Ingredientes:</Text>
          {getIngredients(meal).map((item, index) => (
            <Text key={index} style={styles.ingredient}>
              • {item}
            </Text>
          ))}

          <Text style={styles.sectionTitle}>Modo de preparo:</Text>
          <Text style={styles.instructions}>{meal.strInstructions}</Text>
        </>
      )}

      <View style={styles.buttonContainer}>
        <Button title="Nova Receita" onPress={fetchMeal} color="#f57c00" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  mealName: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  image: {
    width: 320,
    height: 200,
    borderRadius: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
    alignSelf: 'flex-start',
  },
  ingredient: {
    fontSize: 16,
    marginVertical: 2,
    alignSelf: 'flex-start',
  },
  instructions: {
    fontSize: 16,
    marginTop: 8,
    lineHeight: 22,
    textAlign: 'left',
  },
  buttonContainer: {
    marginTop: 24,
    width: '100%',
  },
});
