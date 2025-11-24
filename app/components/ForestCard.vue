<template>
    <article class="card">
      <div class="card-media">
        <img :src="reserve.image" :alt="reserve.name" class="hero" />
        <div class="badges">
          <span class="badge status" v-if="reserve.status">{{ reserve.status }}</span>
          <span class="badge type">{{ reserve.type }}</span>
        </div>
      </div>
  
      <div class="card-body">
        <div class="card-header">
          <h3 class="title">{{ reserve.name }}</h3>
          <div class="location">📍 {{ reserve.district }}</div>
        </div>
  
        <p class="desc">{{ reserve.description }}</p>
  
        <div class="meta-grid">
          <div>
            <div class="meta-label">Area:</div>
            <div class="meta-value">{{ reserve.area }}</div>
          </div>
          <div>
            <div class="meta-label">Established:</div>
            <div class="meta-value">{{ reserve.established }}</div>
          </div>
  
          <div>
            <div class="meta-label">Access:</div>
            <div class="meta-value access">{{ reserve.access.difficulty }}</div>
          </div>
          <div>
            <div class="meta-label">Fees:</div>
            <div class="meta-value">{{ reserve.access.fees }}</div>
          </div>
        </div>
  
        <div class="chips-row">
          <div class="chip-list">
            <strong>Key Wildlife</strong>
            <div class="chips">
              <span
                v-for="(w, idx) in visibleWildlife"
                :key="idx"
                class="chip"
              >{{ w }}</span>
              <span v-if="hiddenWildlifeCount > 0" class="chip">+{{ hiddenWildlifeCount }} more</span>
            </div>
          </div>
        </div>
  
        <div class="chips-row">
          <div class="chip-list">
            <strong>Activities</strong>
            <div class="chips">
              <span v-for="(a, i) in reserve.activities.slice(0,3)" :key="i" class="chip">{{ a }}</span>
              <span v-if="reserve.activities.length > 3" class="chip">+{{ reserve.activities.length - 3 }} more</span>
            </div>
          </div>
        </div>
  
        <div class="contact-row">
          <div class="contact">
            <div class="phone">📞 {{ reserve.contact.phone }}</div>
            <div class="time">⏱ Best time: {{ reserve.access.bestTime }}</div>
          </div>
        </div>
  
        <div class="card-footer">
          <button class="btn">View Details</button>
        </div>
      </div>
    </article>
  </template>
  
  <script>
  import { defineComponent, computed } from 'vue';
  
  export default defineComponent({
    name: 'ForestCard',
    props: {
      reserve: {
        type: Object,
        required: true
      }
    },
    setup(props) {
      const visibleWildlife = computed(() => props.reserve.biodiversity.wildlife.slice(0, 3));
      const hiddenWildlifeCount = computed(() => Math.max(0, props.reserve.biodiversity.wildlife.length - 3));
      return { visibleWildlife, hiddenWildlifeCount };
    }
  });
  </script>
  
  <style scoped>
  .card {
    display: flex;
    flex-direction: column;
    border-radius: 8px;
    overflow: hidden;
    background: #fff;
    box-shadow: 0 6px 18px rgba(16,24,40,0.06);
    border: 1px solid rgba(16,24,40,0.06);
    min-height: 100%;
  }
  .card-media {
    position: relative;
    background: #f3f4f6;
  }
  .hero {
    width: 100%;
    height: 160px;
    object-fit: cover;
    display: block;
  }
  .badges {
    position: absolute;
    left: 12px;
    top: 12px;
    display: flex;
    gap: 8px;
  }
  .badge {
    padding: 6px 10px;
    border-radius: 999px;
    font-size: 12px;
    background: rgba(255,255,255,0.95);
    border: 1px solid rgba(0,0,0,0.06);
  }
  .badge.status {
    background: #e6ffed;
    color: #0f8a3d;
    border: 1px solid rgba(15,138,61,0.12);
  }
  .badge.type {
    background: rgba(255,255,255,0.95);
  }
  
  .card-body {
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  
  .card-header {
    display:flex;
    justify-content: space-between;
    align-items: center;
  }
  .title {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    color: #0f172a;
  }
  .location { font-size: 13px; color:#64748b; }
  
  .desc {
    margin: 0;
    color: #445066;
    font-size: 13px;
    line-height: 1.4;
  }
  
  .meta-grid {
    display: grid;
    grid-template-columns: repeat(2,1fr);
    gap: 10px 20px;
    margin-top: 6px;
    font-size: 13px;
    color: #334155;
  }
  .meta-label { font-weight: 600; color:#475569; font-size:12px; margin-bottom:4px; }
  .meta-value { color:#334155; font-size:14px; }
  
  .chips-row { margin-top: 8px; }
  .chips { display:flex; gap:8px; flex-wrap:wrap; margin-top:6px; }
  .chip {
    padding:6px 10px;
    border-radius:14px;
    background:#f1f5f9;
    font-size:12px;
    border:1px solid rgba(15,23,42,0.03);
  }
  
  .contact-row { margin-top: 8px; color:#475569; font-size:13px; }
  .phone { margin-bottom:4px; }
  .card-footer {
    display:flex;
    justify-content:flex-start;
    margin-top: 6px;
    padding-top: 12px;
    border-top: 1px dashed rgba(15,23,42,0.04);
  }
  .btn {
    background: #06a84e;
    color: white;
    border: none;
    padding: 10px 18px;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
  }
  .btn:hover { opacity: 0.95; }
  </style>
  