var app = new Vue({
    el: '#app',

    data: {
        songs: window.songData,

        search: '',

        currentPage: 1,

        perPage: 20,

        filter: {
            artist: '',
            album: '',
            year: ''
        }
    },

    computed: {

        filteredSongs() {
            return this.songs.filter(song => {

                const matchSearch =
                    song.title
                    .toLowerCase()
                    .includes(this.search.toLowerCase());

                const matchArtist = !this.filter.artist ||
                    song.artist === this.filter.artist;

                const matchYear = !this.filter.year ||
                    song.year == this.filter.year;

                const matchAlbum = !this.filter.album ||
                    song.album === this.filter.album;

                return (
                    matchSearch &&
                    matchArtist &&
                    matchAlbum &&
                    matchYear
                );
            });
        },

        processedSongs() {
            return [...this.filteredSongs].sort((a, b) => {

                if (a.year !== b.year) {
                    return a.year - b.year;
                }

                return a.artist.localeCompare(b.artist);
            });
        },

        paginatedSongs() {

            const start =
                (this.currentPage - 1) * this.perPage;

            const end =
                start + this.perPage;

            return this.processedSongs.slice(start, end);
        },

        totalPages() {
            return Math.ceil(
                this.processedSongs.length / this.perPage
            );
        },

        artists() {
            return [
                ...new Set(
                    this.songs.map(x => x.artist)
                )
            ].sort();
        },

        years() {

            let songs = [...this.songs];

            if (this.filter.artist) {
                songs = songs.filter(
                    x => x.artist === this.filter.artist
                );
            }

            if (this.filter.album) {
                songs = songs.filter(
                    x => x.album === this.filter.album
                );
            }

            return [
                ...new Set(
                    songs
                    .map(x => x.year)
                    .filter(Boolean)
                )
            ].sort((a, b) => a - b);

        },

        albums() {

            if (!this.filter.artist) {
                return [];
            }

            return [
                ...new Set(
                    this.songs
                    .filter(x =>
                        x.artist === this.filter.artist
                    )
                    .map(x => x.album)
                    .filter(x => x && x.trim() !== '')
                )
            ].sort();

        }
    },

    methods: {

        prevPage() {

            if (this.currentPage > 1) {
                this.currentPage--;
            }

        },

        nextPage() {

            if (this.currentPage < this.totalPages) {
                this.currentPage++;
            }

        },

        onImageError(event) {
            event.target.src = 'img/default.jpg';
        }

    },

    watch: {

        search() {
            this.currentPage = 1;
        },

        perPage() {
            this.currentPage = 1;
        },

        filter: {
            deep: true,

            handler() {
                this.currentPage = 1;
            }
        },

        'filter.artist'() {

            this.filter.album = '';
            this.filter.year = '';
            this.currentPage = 1;

        },

        'filter.album'() {

            this.filter.year = '';

            this.currentPage = 1;

        }

    }
});