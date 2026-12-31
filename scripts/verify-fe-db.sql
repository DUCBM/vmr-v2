-- Read-only round trip: normalized Nha Trang 2026 records must reproduce the FE import manifest.
with sample as (
  select d.id from public.vm_a_editions d join public.vm_a_events e on e.id=d.event_id
  where e.slug='nhatrang' and d.season_year=2026
), source as (
  select dataset,payload from vm_private.vm_fe_source_datasets where batch='fe-nhatrang-2026-20261230'
), actual(dataset,payload) as (
  select 'EVENT_CITIES',jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
    'id',e.slug,'name',e.name,'date',to_char(d.race_date,'DD/MM/YYYY'),
    'isCompleted',d.is_completed,'status',d.fe_status,'active',case when e.is_default then true end
  )) order by e.sort_order)
  from public.vm_a_events e join public.vm_a_editions d on d.event_id=e.id
  where d.is_current and e.is_active and d.is_active
  union all
  select 'EDITIONS',jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
    'id',e.slug,'name',e.name,'date',to_char(d.race_date,'DD/MM/YYYY'),
    'year',d.season_year,'isCompleted',d.is_completed,'status',d.fe_status,'primary',d.is_current,
    'active',case when d.is_current and e.is_default then true end
  )) order by d.sort_order)
  from public.vm_a_events e join public.vm_a_editions d on d.event_id=e.id
  where e.is_active and d.is_active and d.data_origin='fe-demo'
  union all
  select 'HERO_SLIDES',jsonb_agg(jsonb_build_object(
    'id',split_part(code,'-',2)::int,'tabLabel',tab_label,'tag',tag,'location',location,
    'timeMoment',time_moment,'title',title,'description',description,'category',category,
    'statsBadge',stats_badge,'subtitle',subtitle,'image',desktop_url
  ) order by sort_order)
  from public.vm_a_hero_slides where edition_id=(select id from sample) and is_active
  union all
  select 'ROUTE_DETAILS',jsonb_object_agg(code,jsonb_build_object(
    'label',route_label,'startTime',start_time_label,'cutoffTime',cutoff_time_label,
    'waterStations',water_stations||' Trạm tiếp nước','medicalPoints',medical_stations||' Trạm y tế',
    'elevationGain','+'||elevation_gain_m||'m','description',description
  )) from public.vm_a_courses where edition_id=(select id from sample) and is_active and code<>'1KM'
  union all
  select 'TIMELINE_EVENTS',jsonb_agg(jsonb_build_object(
    'id',code,'time',time_label,'title',title,'location',location,'description',description,'badgeType',kind
  ) order by sort_order)
  from public.vm_a_schedule where edition_id=(select id from sample) and is_active
  union all
  select 'NEWS_DATA',jsonb_agg(jsonb_build_object(
    'id',code,'title',title,'summary',summary,'date',to_char(article_date,'DD/MM/YYYY'),
    'readTime',read_minutes||' phút đọc','image',image_url
  ) order by sort_order)
  from public.vm_a_news where edition_id=(select id from sample) and is_active
  union all
  select 'PHOTO_GALLERY_ITEMS',jsonb_agg(jsonb_build_object(
    'id',code,'title',title,'category',theme,'tag',tag,'photoCount',photo_count,
    'distance',distance_code,'location',location,'folderCode',folder_code,'cover',cover_url
  ) order by sort_order)
  from public.vm_a_albums where edition_id=(select id from sample) and is_active
  union all
  select 'SPONSORS',jsonb_agg(jsonb_build_object(
    'brand',brand_code,'name',logo_label,'placement',placement,'group',sponsor_group,
    'groupOrder',group_order,'cardTitle',card_title,'description',description
  ) order by placement,sort_order)
  from public.vm_a_sponsor_placements where edition_id=(select id from sample) and is_active
  union all
  select 'VENUE_THUMBS',jsonb_agg(jsonb_build_object('name',title,'img',image_url) order by sort_order)
  from public.vm_a_info_blocks where edition_id=(select id from sample) and is_active and code ~ '^venue-[0-9]+$'
  union all
  select 'RULES_RAW_HTML',jsonb_build_object('html',body_html)
  from public.vm_a_info_blocks where edition_id=(select id from sample) and is_active and code='rules'
  union all
  select 'INFO_PANELS',jsonb_agg(jsonb_build_object('code',code,'tab',tab,'title',title,
    'paragraphs',to_jsonb(string_to_array(body,chr(10)))) order by sort_order)
  from public.vm_a_info_blocks where edition_id=(select id from sample) and is_active
    and code in ('venue-description','bib','registration-flow','operations')
  union all
  select 'PRICING_DATA',jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
    'distance',distance_code,'price',price_label,'priceNum',price_vnd,'highlight',case when highlight then true end
  )) order by sort_order)
  from public.vm_a_ticket_prices where edition_id=(select id from sample)
  union all
  select 'MERCHANDISE_ADDONS',jsonb_agg(jsonb_build_object(
    'id',code,'title',name,'description',description,'price',price_vnd,'category',category,'iconName',icon_name
  ) order by sort_order)
  from public.vm_a_addons where edition_id=(select id from sample) and channel='cart'
  union all
  select 'REG_MERCHANDISE_ITEMS',jsonb_agg(jsonb_build_object(
    'id',code,'name',name,'desc',description,'price',price_vnd,'icon',icon_name,'tag',tag
  ) order by sort_order)
  from public.vm_a_addons where edition_id=(select id from sample) and channel='registration'
  union all
  select 'REG_DISTANCE_CARDS',jsonb_agg(registration_details order by sort_order)
  from public.vm_a_courses where edition_id=(select id from sample) and is_active and code<>'1KM'
  union all
  select 'MOCK_RUNNERS',jsonb_agg(jsonb_build_object(
    'rank',rank,'name',runner_name,'bib',bib,'finishTime',finish_time,'pace',pace,'gender',gender,
    'distance',replace(distance_code,'KM','K')
  ) order by array_position(array['42KM','21KM','10KM','5KM'],distance_code),gender desc,rank)
  from public.vm_a_result_samples where edition_id=(select id from sample)
  union all
  select code,payload from public.vm_a_sample_configs where edition_id=(select id from sample)
)
select coalesce(s.dataset,a.dataset) as dataset,
  s.payload is not distinct from a.payload as matches,
  case when s.payload is distinct from a.payload then jsonb_build_object('expected',s.payload,'actual',a.payload) end as differences
from source s full join actual a using(dataset) order by dataset;
