import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Film = {
  id: string;
  title: string;
  year: number;
  genre: string;
  poster: string;
};

const INITIAL_FILMS: Film[] = [
  { id: "shawshank", title: "The Shawshank Redemption", year: 1994, genre: "Dram", poster: "https://image.tmdb.org/t/p/w342/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg" },
  { id: "godfather", title: "The Godfather", year: 1972, genre: "Cinayət", poster: "https://image.tmdb.org/t/p/w342/hek3koDUyRQk7FIhPXsa6mT2Zc3.jpg" },
  { id: "dark-knight", title: "The Dark Knight", year: 2008, genre: "Aksiyon", poster: "https://image.tmdb.org/t/p/w342/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { id: "pulp-fiction", title: "Pulp Fiction", year: 1994, genre: "Cinayət", poster: "https://image.tmdb.org/t/p/w342/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg" },
  { id: "forrest-gump", title: "Forrest Gump", year: 1994, genre: "Dram", poster: "https://image.tmdb.org/t/p/w342/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg" },
  { id: "matrix", title: "The Matrix", year: 1999, genre: "Elmi-fantastika", poster: "https://image.tmdb.org/t/p/w342/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
  { id: "titanic", title: "Titanic", year: 1997, genre: "Romantika", poster: "https://image.tmdb.org/t/p/w342/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg" },
  { id: "schindler", title: "Schindler's List", year: 1993, genre: "Tarixi dram", poster: "https://image.tmdb.org/t/p/w342/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg" },
  { id: "lion-king", title: "The Lion King", year: 1994, genre: "Animasiya", poster: "https://image.tmdb.org/t/p/w342/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg" },
  { id: "green-mile", title: "The Green Mile", year: 1999, genre: "Fantastika", poster: "https://image.tmdb.org/t/p/w342/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg" },
];

function ItemSeparator() {
  return <View style={styles.separator} />;
}

function FilmPoster({ poster, title }: { poster: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <View style={[styles.poster, styles.posterFallback]}>
        <Text style={styles.posterFallbackIcon}>🎞️</Text>
        <Text style={styles.posterFallbackText}>AFİŞ YOXDUR</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: poster }}
      style={styles.poster}
      resizeMode="cover"
      accessibilityLabel={`${title} filminin afişi`}
      onError={() => setFailed(true)}
    />
  );
}

export default function Index() {
  const [films, setFilms] = useState<Film[]>(INITIAL_FILMS);

  const renderFilm: ListRenderItem<Film> = ({ item }) => {
    const classicFilm = item.year < 2000;

    return (
      <View style={styles.filmRow}>
        <FilmPoster poster={item.poster} title={item.title} />
        <View style={styles.filmInfo}>
          <Text style={styles.filmTitle}>{item.title}</Text>
          <Text style={styles.filmGenre}>{item.genre}</Text>
          <View style={[styles.yearBadge, classicFilm && styles.classicYearBadge]}>
            <Text style={[styles.yearText, classicFilm && styles.classicYearText]}>{item.year}</Text>
          </View>
        </View>
        <Text style={styles.rowArrow}>›</Text>
      </View>
    );
  };

  const listHeader = (
    <View style={styles.header}>
      <View style={styles.kickerRow}>
        <View style={styles.kickerDot} />
        <Text style={styles.kicker}>DƏRS 6  ·  FLATLIST</Text>
      </View>
      <View style={styles.titleRow}>
        <View style={styles.titleCopy}>
          <Text style={styles.title}>Film arxivi</Text>
          <Text style={styles.subtitle}>Seçilmiş filmlərdən ibarət siyahı</Text>
        </View>
        <View style={styles.countBadge}>
          <Text style={styles.countNumber}>{films.length}</Text>
          <Text style={styles.countLabel}>film</Text>
        </View>
      </View>
      {films.length > 0 && (
        <Pressable
          accessibilityRole="button"
          onPress={() => setFilms([])}
          style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}
        >
          <Text style={styles.clearButtonText}>Siyahını boşalt</Text>
        </Pressable>
      )}
      <Text style={styles.listLabel}>BÜTÜN FİLMLƏR</Text>
    </View>
  );

  const emptyList = (
    <View style={styles.emptyCard}>
      <View style={styles.emptyIcon}>
        <Text style={styles.emptyIconText}>🎬</Text>
      </View>
      <Text style={styles.emptyTitle}>Film yoxdur</Text>
      <Text style={styles.emptyText}>Siyahı boşdur. Filmləri yenidən əlavə edə bilərsən.</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => setFilms(INITIAL_FILMS)}
        style={({ pressed }) => [styles.restoreButton, pressed && styles.pressed]}
      >
        <Text style={styles.restoreButtonText}>Siyahını bərpa et</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <FlatList<Film>
        style={styles.list}
        contentContainerStyle={styles.listContent}
        data={films}
        renderItem={renderFilm}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={emptyList}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f5f7f4" },
  list: { flex: 1 },
  listContent: { flexGrow: 1, paddingHorizontal: 22, paddingBottom: 28 },
  header: { paddingTop: 18, paddingBottom: 16 },
  kickerRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 17 },
  kickerDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#4e8c68" },
  kicker: { color: "#758279", fontSize: 10, fontWeight: "700", letterSpacing: 1.3 },
  titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  titleCopy: { flex: 1, paddingRight: 12 },
  title: { color: "#24372c", fontSize: 30, fontWeight: "800", letterSpacing: -0.5 },
  subtitle: { color: "#818c84", fontSize: 13, marginTop: 5 },
  countBadge: { minWidth: 62, height: 62, borderRadius: 19, backgroundColor: "#e7f0e8", alignItems: "center", justifyContent: "center" },
  countNumber: { color: "#32634d", fontSize: 20, lineHeight: 23, fontWeight: "800" },
  countLabel: { color: "#718378", fontSize: 10, marginTop: 2 },
  clearButton: { alignSelf: "flex-start", paddingHorizontal: 13, paddingVertical: 8, marginTop: 16, borderRadius: 12, backgroundColor: "#ffffff", borderWidth: 1, borderColor: "#e3e9e3" },
  clearButtonText: { color: "#66766b", fontSize: 11, fontWeight: "600" },
  listLabel: { color: "#7d8980", fontSize: 10, fontWeight: "700", letterSpacing: 1.2, marginTop: 23, marginBottom: 4 },
  filmRow: { minHeight: 132, flexDirection: "row", alignItems: "center", paddingVertical: 12 },
  poster: { width: 76, height: 108, borderRadius: 12, backgroundColor: "#e4e9e3" },
  posterFallback: { alignItems: "center", justifyContent: "center", padding: 5 },
  posterFallbackIcon: { fontSize: 24 },
  posterFallbackText: { color: "#718378", fontSize: 7, fontWeight: "700", textAlign: "center", marginTop: 4 },
  filmInfo: { flex: 1, alignItems: "flex-start", paddingHorizontal: 15 },
  filmTitle: { color: "#26392e", fontSize: 15, lineHeight: 20, fontWeight: "700" },
  filmGenre: { color: "#879189", fontSize: 12, marginTop: 6 },
  yearBadge: { paddingHorizontal: 10, paddingVertical: 5, marginTop: 10, borderRadius: 9, backgroundColor: "#edf0ed" },
  classicYearBadge: { backgroundColor: "#fff1dc" },
  yearText: { color: "#727d75", fontSize: 11, fontWeight: "700" },
  classicYearText: { color: "#a46c20" },
  rowArrow: { color: "#a7b0a9", fontSize: 25, paddingHorizontal: 5 },
  separator: { height: 1, backgroundColor: "#e4e9e3", marginLeft: 91 },
  emptyCard: { flex: 1, minHeight: 280, alignItems: "center", justifyContent: "center", paddingHorizontal: 28, marginTop: 16, borderRadius: 23, backgroundColor: "#ffffff", borderWidth: 1, borderColor: "#e7ece7" },
  emptyIcon: { width: 60, height: 60, borderRadius: 21, backgroundColor: "#edf3ee", alignItems: "center", justifyContent: "center" },
  emptyIconText: { fontSize: 25 },
  emptyTitle: { color: "#293d31", fontSize: 19, fontWeight: "700", marginTop: 15 },
  emptyText: { color: "#879189", fontSize: 12, lineHeight: 18, textAlign: "center", marginTop: 6 },
  restoreButton: { backgroundColor: "#32634d", paddingHorizontal: 17, paddingVertical: 11, borderRadius: 13, marginTop: 18 },
  restoreButtonText: { color: "#ffffff", fontSize: 12, fontWeight: "700" },
  pressed: { opacity: 0.7 },
});
